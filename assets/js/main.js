// Conekta_All · main.js
// Só melhora a página; nada aqui é necessário para ler ou navegar.
// Sem escuta de rolagem: tudo usa IntersectionObserver, que roda fora do fio principal.
(() => {
  const root = document.documentElement;
  const hasObserver = "IntersectionObserver" in window;

  // A classe "js" liga os estilos que dependem de script (revelar ao rolar).
  // Ela é posta aqui, e não no HTML, para o conteúdo nunca ficar escondido se o script falhar.
  root.classList.add("js");

  // ---- Cabeçalho: fundo sólido depois que a página rola ----
  const header = document.querySelector("[data-header]");
  const sentinel = document.querySelector("[data-scroll-sentinel]");
  if (header && sentinel && hasObserver) {
    new IntersectionObserver(([entry]) => {
      header.classList.toggle("is-scrolled", !entry.isIntersecting);
    }).observe(sentinel);
  }

  // ---- Revelar seções ao rolar (uma vez só) ----
  const revealables = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!hasObserver || reduceMotion) {
    revealables.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealables.forEach((el) => revealer.observe(el));
  }

  // ---- Barra de ação do celular ----
  // Aparece só quando nenhuma área que já tem a ação principal está na tela
  // (primeira dobra, planos, perguntas, fechamento): nunca há dois botões primários juntos.
  const actionBar = document.querySelector("[data-action-bar]");
  const hideZones = document.querySelectorAll("[data-hide-action-bar]");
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
    document.querySelectorAll("a[data-app-link]").forEach((link) => {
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
