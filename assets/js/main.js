// Conekta_All · main.js
// Só melhora a página: sem este arquivo, todo o texto continua legível e os links funcionam.
// Sem escuta de rolagem e sem laço de animação: IntersectionObserver decide quando algo começa,
// o CSS faz o movimento (transform e opacity) e o JS só troca classes, atributos e variáveis.
(() => {
  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const hasObserver = "IntersectionObserver" in window;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // A classe "js" liga os estilos que dependem de script. É posta aqui, e não no HTML,
  // para nenhum conteúdo ficar escondido se o script falhar.
  root.classList.add("js");

  // Controles que só fazem sentido com script saem do HTML desligados e são ligados aqui.
  $$("[data-needs-js]").forEach((control) => (control.disabled = false));

  const activate = (items, index) => items.forEach((item, i) => item.classList.toggle("is-active", i === index));

  // No celular, a resposta a um toque pode estar fora da tela: rola só o necessário para mostrá-la.
  // Se já está visível, nada se move.
  const show = (el) => el.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

  // Arrastar para o lado (dedo ou mouse) = anterior / próximo
  const onSwipe = (el, move) => {
    let startX = null;
    let swiped = false;
    el.addEventListener("pointerdown", (event) => {
      startX = event.clientX;
      swiped = false;
    });
    el.addEventListener("pointerup", (event) => {
      if (startX === null) return;
      const distance = event.clientX - startX;
      startX = null;
      if (Math.abs(distance) < 40) return;
      swiped = true;
      move(distance < 0 ? 1 : -1);
    });
    el.addEventListener("pointercancel", () => (startX = null));
    // o clique que vem no fim de um arraste não conta como toque
    el.addEventListener("click", (event) => swiped && event.stopPropagation(), true);
  };

  // ---- Cabeçalho: linha embaixo depois que a página rola ----
  const header = $("[data-header]");
  const sentinel = $("[data-scroll-sentinel]");
  if (header && sentinel && hasObserver) {
    new IntersectionObserver(([entry]) => {
      header.classList.toggle("is-scrolled", !entry.isIntersecting);
    }).observe(sentinel);
  }

  // ---- Abas (telas, conversas, IAs) ----
  // Teclado: setas trocam, Home e End vão às pontas. Só a aba escolhida recebe Tab.
  // onChange roda a cada troca; onPick, só quando a pessoa toca em uma aba.
  const setupTabs = (scope, { onChange = () => {}, onPick = () => {} } = {}) => {
    const tabs = $$("[role=tab]", scope);
    const panels = $$("[role=tabpanel]", scope);
    let current = -1;
    const select = (index, focus = false) => {
      const next = (index + tabs.length) % tabs.length;
      if (next === current) return;
      current = next;
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === next));
        tab.tabIndex = i === next ? 0 : -1;
      });
      activate(panels, next);
      if (focus) tabs[next].focus();
      onChange(next, tabs[next]);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => {
        select(i);
        onPick(panels[i]);
      });
      tab.addEventListener("keydown", (event) => {
        const moves = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
        if (!(event.key in moves)) return;
        event.preventDefault();
        select(moves[event.key], true);
      });
    });
    select(0);
    return { select, get current() { return current; } };
  };

  // ---- Mapa do dia ----
  // Toca uma vez, do começo ao fim, e para. Qualquer toque da pessoa assume o controle.
  const day = $("[data-daymap]");
  if (day) {
    const stops = $$(".stop", day);
    const buttons = stops.map((stop) => $("button", stop));
    const moments = $$("[data-moments] > *");
    const names = $$("[data-daymap-person]", day);
    const lines = $$("path[data-person]", day);
    const track = $("[data-daymap-track]", day);
    const play = $("[data-daymap-play]", day);
    const playLabel = $("[data-daymap-play-label]", day);
    const PAUSE_ON_STOP = 3200;
    let current = 0;
    let timer = 0;
    let playing = false;
    let person = "";   // vazio: a família toda

    const isShown = (index) => !person || stops[index].dataset.who.split(" ").includes(person);
    // próxima parada na direção pedida, pulando as que não são da pessoa; sem próxima, fica onde está
    const next = (from, step) => {
      for (let i = from + step; stops[i]; i += step) if (isShown(i)) return i;
      return from;
    };
    const first = () => (isShown(0) ? 0 : next(0, 1));
    const isLast = () => next(current, 1) === current;

    const go = (index) => {
      current = index;
      track.style.setProperty("--now-x", stops[current].style.getPropertyValue("--x"));
      buttons.forEach((button, i) => {
        if (i === current) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
      activate(moments, current);
    };
    const label = () => {
      playLabel.textContent = playing ? "Pausar" : current === first() ? "Ver o dia" : isLast() ? "Rever o dia" : "Continuar";
    };
    const stop = () => {
      window.clearInterval(timer);
      playing = false;
      label();
    };
    const start = () => {
      if (isLast()) go(first());
      playing = true;
      label();
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        go(next(current, 1));
        if (isLast()) stop();
      }, PAUSE_ON_STOP);
    };
    const take = (index) => {
      go(index);
      stop();
    };
    // um nome mostra só o dia da pessoa; o mesmo nome de novo devolve a família toda
    const choose = (name) => {
      person = name === person ? "" : name;
      day.classList.toggle("has-person", Boolean(person));
      names.forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.person === person)));
      lines.forEach((el) => el.classList.toggle("is-dim", Boolean(person) && el.dataset.person !== person));
      stops.forEach((el, i) => el.classList.toggle("is-out", !isShown(i)));
      take(isShown(current) ? current : isLast() ? first() : next(current, 1));
    };

    buttons.forEach((button, i) => button.addEventListener("click", () => take(i)));
    play.addEventListener("click", () => (playing ? stop() : start()));
    names.forEach((el) => el.addEventListener("click", () => choose(el.dataset.person)));
    onSwipe($("[data-daymap-viewport]", day), (step) => take(next(current, step)));
    go(0);
    label();

    // só anda com o mapa na tela; fora dela, o relógio para
    if (hasObserver && !reduceMotion) {
      let started = false;
      let paused = false;
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && (!started || paused)) {
            started = true;
            paused = false;
            start();
          } else if (!entry.isIntersecting && playing) {
            paused = true;
            stop();
          }
        },
        { threshold: 0.35 },
      ).observe(day);
    }
  }

  // ---- Juntar aplicativos ----
  const gather = $("[data-gather]");
  if (gather) {
    const tiles = $("[data-tiles]", gather);
    const options = $$("[data-gather-option]", gather);
    const set = (loose) => {
      tiles.classList.toggle("is-loose", loose);
      options.forEach((option) => option.setAttribute("aria-pressed", String((option.dataset.gatherOption === "loose") === loose)));
    };
    let touched = false;
    options.forEach((option) =>
      option.addEventListener("click", () => {
        touched = true;
        set(option.dataset.gatherOption === "loose");
      }),
    );
    if (hasObserver && !reduceMotion) {
      set(true);
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          window.setTimeout(() => !touched && set(false), 1100);
        },
        { threshold: 0.6 },
      );
      observer.observe(tiles);
    } else {
      set(false);
    }
  }

  // ---- Por dentro: leque de telas ----
  const inside = $("[data-inside]");
  if (inside) {
    const phones = $$("[data-fan] > .device", inside);
    const strip = $("[role=tablist]", inside);
    let opened = false;
    const spread = (index, tab) => {
      phones.forEach((phone, i) => {
        let offset = i - index;
        if (offset > phones.length / 2) offset -= phones.length;
        if (offset < -phones.length / 2) offset += phones.length;
        phone.dataset.offset = offset;
        phone.style.setProperty("--o", offset);
        phone.setAttribute("aria-hidden", String(offset !== 0));
      });
      // no celular, traz a aba escolhida para o meio da fila sem mexer na página
      // (na abertura não: ler medidas aqui obrigaria o navegador a montar a página duas vezes)
      if (opened) strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    };
    const tabs = setupTabs(inside, { onChange: spread });
    opened = true;
    phones.forEach((phone, i) => phone.addEventListener("click", () => tabs.select(i)));
    onSwipe($("[data-fan]", inside), (step) => tabs.select(tabs.current + step));
  }

  // ---- WhatsApp: escolher, conferir, confirmar ----
  const talk = $("[data-talk]");
  if (talk) {
    setupTabs(talk, { onPick: () => show($(".device", talk)) });
    const slots = $$("[data-kept-slot]", talk);
    const status = $("[data-kept-status]", talk);
    $$("[data-confirm]", talk).forEach((button, i) =>
      button.addEventListener("click", () => {
        slots[i].classList.add("is-filled");
        show(slots[i]);
        button.textContent = "Guardado";
        button.disabled = true;
        status.textContent = `Guardado no aplicativo: ${button.dataset.confirm}`;
      }),
    );
  }

  // ---- As 15 IAs ----
  const ais = $("[data-ais]");
  if (ais) setupTabs(ais, { onPick: show });

  // ---- Família: chaves de compartilhamento ----
  // o CSS mostra o valor compartilhado ou "Privado" conforme o aria-checked
  $$("[role=switch]").forEach((control) =>
    control.addEventListener("click", () => {
      control.setAttribute("aria-checked", String(control.getAttribute("aria-checked") !== "true"));
    }),
  );

  // ---- Barra de ação do celular ----
  // Aparece só quando nenhuma área que já tem a ação principal está na tela:
  // nunca há dois botões primários juntos.
  const actionBar = $("[data-action-bar]");
  const hideZones = $$("[data-hide-action-bar]");
  if (actionBar && hideZones.length && hasObserver) {
    const onScreen = new Set();
    const zoneObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      actionBar.classList.toggle("is-visible", onScreen.size === 0);
    });
    hideZones.forEach((zone) => zoneObserver.observe(zone));
  }

  // ---- Origem do anúncio ----
  // Repassa só os parâmetros utm_* da visita aos links que levam ao aplicativo,
  // para o cadastro saber de qual campanha a pessoa veio. Nenhum outro dado é enviado.
  const visit = new URLSearchParams(window.location.search);
  const utm = [...visit.entries()].filter(([key]) => key.toLowerCase().startsWith("utm_"));
  if (utm.length) {
    $$("a[data-app-link]").forEach((link) => {
      try {
        const url = new URL(link.href);
        utm.forEach(([key, value]) => {
          if (!url.searchParams.has(key)) url.searchParams.set(key, value);
        });
        link.href = url.toString();
      } catch {
        /* link inválido: mantém como está */
      }
    });
  }
})();
