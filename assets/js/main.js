// Conekta · main.js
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

  // ---- Da bagunça ao lugar certo ----
  // Quem dirige o movimento é a rolagem, em CSS. Sem suporte a rolagem animada, o mesmo
  // movimento toca uma vez pelo relógio, quando o palco aparece. Com movimento reduzido, nada liga.
  const order = $("[data-order]");
  if (order && hasObserver && !reduceMotion && CSS.supports("width: hypot(1px, 1px)")) {
    order.classList.add("is-live");
    if (!CSS.supports("animation-timeline: view()")) {
      order.classList.add("is-waiting");
      const once = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          once.disconnect();
          order.classList.remove("is-waiting");
        },
        { threshold: 0.6 },
      );
      once.observe($(".order__stage", order));
    }
    // enquanto o palco cobre a tela, o cabeçalho e a barra do celular saem da frente
    new IntersectionObserver(([entry]) => root.classList.toggle("is-staging", entry.isIntersecting), {
      rootMargin: "0px 0px -98% 0px",
    }).observe(order);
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

  // ---- WhatsApp: quatro exemplos ----
  const talk = $("[data-talk]");
  if (talk) setupTabs(talk, { onPick: show });

  // ---- Família: chaves de compartilhamento ----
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
