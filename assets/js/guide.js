// Guia de design do Conekta: preenche as amostras lendo os valores do CSS que está valendo,
// para o guia nunca dizer uma coisa e o código fazer outra.
(() => {
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const px = (value) => `${Math.round(parseFloat(value) * 10) / 10} px`.replace(".", ",");

  /* ---------- Papéis de cor nos cinco contextos, com o contraste medido ---------- */
  const contextos = [
    ["", "Claro"],
    ["sky", "Céu"],
    ["royal", "Royal"],
    ["night", "Noite"],
    ["app", "App"],
  ];
  // papel, o que faz e, quando é texto, sobre qual papel ele é lido
  const papeis = [
    ["ground", "Fundo"],
    ["surface", "Painel sobre o fundo"],
    ["surface-raised", "Painel que flutua"],
    ["fill-2", "Segundo degrau"],
    ["text", "Texto", "ground"],
    ["text-muted", "Texto de apoio", "ground"],
    ["accent-text", "Texto com destaque", "ground"],
    ["primary", "Ação"],
    ["primary-hover", "Ação com o ponteiro"],
    ["primary-pressed", "Ação apertada"],
    ["on-primary", "Texto da ação", "primary"],
    ["border", "Borda"],
    ["border-hover", "Borda com o ponteiro"],
    ["divider", "Linha que separa"],
    ["tint-hover-soft", "Fundo com o ponteiro"],
    ["tint-selected", "Fundo da escolha"],
    ["focus", "Anel de foco"],
    ["success-text", "Deu certo", "success-bg"],
    ["warn-text", "Atenção", "warn-bg"],
    ["danger-text", "Emergência", "danger-bg"],
  ];

  const cor = (texto) => {
    const n = texto.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 0];
    return { r: n[0], g: n[1], b: n[2], a: n[3] ?? 1 };
  };
  const sobre = (c, f) => ({
    r: c.r * c.a + f.r * (1 - c.a),
    g: c.g * c.a + f.g * (1 - c.a),
    b: c.b * c.a + f.b * (1 - c.a),
    a: 1,
  });
  const luz = ({ r, g, b }) => {
    const [x, y, z] = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const contraste = (a, b) => {
    const [x, y] = [luz(a), luz(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };

  document.querySelectorAll("[data-roles]").forEach((tabela) => {
    const cabeca = tabela.tHead.rows[0];
    contextos.forEach(([, nome]) => {
      const th = el("th", "", nome);
      th.scope = "col";
      cabeca.append(th);
    });
    // uma sonda por contexto, para ler a cor já resolvida
    const sondas = contextos.map(([superficie]) => {
      const caixa = el("div");
      if (superficie) caixa.dataset.surface = superficie;
      const ponto = el("i");
      caixa.append(ponto);
      caixa.hidden = true;
      tabela.after(caixa);
      return (papel) => {
        ponto.style.color = `var(--color-${papel})`;
        return cor(getComputedStyle(ponto).color);
      };
    });
    papeis.forEach(([papel, uso, base]) => {
      const linha = tabela.tBodies[0].insertRow();
      const nome = el("th", "", uso);
      nome.scope = "row";
      nome.append(el("br"), el("code", "guide-meta", `--color-${papel}`));
      linha.append(nome);
      contextos.forEach(([superficie], i) => {
        const ler = sondas[i];
        const celula = linha.insertCell();
        const caixa = el("span", "roles__cell");
        const chip = el("span", "roles__chip");
        if (superficie) chip.dataset.surface = superficie;
        const tinta = el("i");
        tinta.style.backgroundColor = `var(--color-${papel})`;
        chip.append(tinta);
        caixa.append(chip);
        if (base) {
          const fundo = sobre(ler(base), ler("ground"));
          const razao = contraste(sobre(ler(papel), fundo), fundo);
          caixa.append(el("span", razao < 4.5 ? "is-low" : "", razao.toFixed(1).replace(".", ",")));
        }
        celula.append(caixa);
      });
    });
  });

  /* ---------- Tipografia: o que está sendo desenhado agora ---------- */
  const medirTexto = () => {
    document.querySelectorAll("[data-type-meta]").forEach((meta) => {
      const s = getComputedStyle(meta.previousElementSibling);
      const familia = s.fontFamily.split(",")[0].replaceAll('"', "").replace(" Variable", "");
      meta.textContent = `${meta.dataset.typeMeta}: ${familia} ${s.fontWeight}, ${px(s.fontSize)} com entrelinha de ${px(s.lineHeight)}`;
    });
  };
  medirTexto();

  /* ---------- Espaço, raio e medidas ---------- */
  document.querySelectorAll("[data-scale]").forEach((lugar) => {
    lugar.dataset.scale.split(",").forEach((token) => {
      const linha = el("div", "scale__row");
      const barra = el("span", "scale__bar");
      barra.style.width = `var(${token})`;
      const nome = el("span", "guide-meta");
      linha.append(nome, barra);
      lugar.append(linha);
      nome.textContent = `${token.slice(2)}, ${px(getComputedStyle(barra).width)}`;
    });
  });

  document.querySelectorAll("[data-radius]").forEach((lugar) => {
    lugar.dataset.radius.split(",").forEach((token) => {
      const figura = el("figure");
      const amostra = el("i");
      amostra.style.borderRadius = `var(${token})`;
      figura.append(amostra);
      lugar.append(figura);
      const legenda = el("figcaption", "", token);
      legenda.append(el("span", "", token.endsWith("full") ? "pílula" : px(getComputedStyle(amostra).borderTopLeftRadius)));
      figura.append(legenda);
    });
  });

  document.querySelectorAll("[data-measures]").forEach((corpo) => {
    const sonda = el("div");
    sonda.style.position = "absolute";
    document.body.append(sonda);
    corpo.dataset.measures.split(",").forEach((par) => {
      const [nome, token] = par.split("|");
      sonda.style.width = `var(${token})`;
      const linha = corpo.insertRow();
      linha.insertCell().textContent = nome;
      linha.insertCell().append(el("code", "", token));
      linha.insertCell().textContent = px(getComputedStyle(sonda).width);
    });
    sonda.remove();
  });

  /* ---------- Chaves de exemplo ---------- */
  document.addEventListener("click", (evento) => {
    const chave = evento.target.closest("[data-guide-toggle]");
    if (chave) chave.setAttribute("aria-checked", String(chave.getAttribute("aria-checked") !== "true"));
  });

  /* ---------- Navegação: marca a seção que está na tela ---------- */
  const links = new Map([...document.querySelectorAll(".guide-nav a")].map((a) => [a.hash.slice(1), a]));
  const vigia = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        links.forEach((a) => a.removeAttribute("aria-current"));
        links.get(entrada.target.id)?.setAttribute("aria-current", "true");
      });
    },
    { rootMargin: "-20% 0px -75% 0px" },
  );
  links.forEach((_, id) => {
    const secao = document.getElementById(id);
    if (secao) vigia.observe(secao);
  });
})();
