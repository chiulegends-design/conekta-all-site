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
  // A história corre pelo relógio, em CSS (landing.css, "o efeito"): nunca fica presa no meio.
  // A rolagem só dá a partida, apressa e faz voltar. Quem avisa são três marcas invisíveis na seção.
  // Movimento reduzido, tela baixa (celular deitado) ou navegador antigo: nada liga, tudo já está no lugar.
  const order = $("[data-order]");
  if (order && hasObserver && !reduceMotion && CSS.supports("(height: 1svh) and (overflow: clip)")) {
    // [quanto a pessoa rolou com o palco preso, em % da tela; velocidade da história]
    const paces = [[14, 1], [68, 1.7], [100, 3]];
    const back = -2.2;
    const tall = window.matchMedia("(min-height: 32rem)");
    const wide = window.matchMedia("(min-width: 62rem)");
    const marks = paces.map(([at]) => {
      const mark = document.createElement("i");
      mark.className = "order__mark";
      mark.style.setProperty("--at", at);
      return order.appendChild(mark);
    });
    const passed = [];
    let parts = [];
    let pace = 0; // 0 = a bagunça ainda está parada
    let fresh = true;

    // Junta as animações e faz todas acabarem no mesmo instante: assim voltam em sincronia.
    const gather = () => {
      parts = order.getAnimations({ subtree: true }).filter(({ animationName: name }) => name?.startsWith("order-") && name !== "order-drift");
      const ends = parts.map(({ effect }) => effect.getTiming()).map(({ delay, duration }) => delay + duration);
      const last = Math.max(...ends);
      parts.forEach(({ effect }, i) => effect.updateTiming({ endDelay: last - ends[i] }));
    };
    const run = (next) => {
      if (next === pace) return;
      if (!pace) gather();
      pace = next;
      parts.forEach((part) => {
        const end = part.effect.getComputedTiming().endTime;
        // quem já chegou ao fim não recomeça
        if (!(next > 0 ? part.currentTime < end : part.currentTime > 0)) return;
        // quando a animação terminou ou está parada, updatePlaybackRate é assíncrono e
        // play() rebobina com a direção antiga antes da nova valer; playbackRate aplica na hora
        if (part.playState === "running") {
          part.updatePlaybackRate(next);
        } else {
          part.playbackRate = next;
          part.play();
        }
      });
    };
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (passed[marks.indexOf(target)] = isIntersecting));
        const reached = passed.lastIndexOf(true);
        if (reached >= 0 && fresh) {
          // chegou já depois da partida (página recarregada, link direto): mostra o fim, sem tocar
          gather();
          pace = paces[reached][1];
          parts.forEach((part) => part.finish());
        } else if (reached >= 0) run(paces[reached][1]);
        else if (pace) run(back);
        fresh = false;
      },
      // a marca conta como passada quando está acima da tela
      { rootMargin: "100000% 0px -100% 0px" },
    );
    // enquanto o palco cobre a tela, o cabeçalho e a barra do celular saem da frente
    let covers = false;
    const clear = () => root.classList.toggle("is-staging", covers && tall.matches);
    new IntersectionObserver(
      ([entry]) => {
        covers = entry.isIntersecting;
        clear();
      },
      { rootMargin: "0px 0px -98% 0px" },
    ).observe(order);

    const stage = () => {
      watcher.disconnect();
      order.classList.toggle("is-live", tall.matches);
      clear();
      passed.length = 0;
      parts.forEach((part) => {
        part.effect.updateTiming({ endDelay: 0 });
        part.playbackRate = 1;
        part.currentTime = 0;
        part.pause();
      });
      parts = [];
      pace = 0;
      fresh = true;
      if (tall.matches) marks.forEach((mark) => watcher.observe(mark));
    };
    stage();
    [tall, wide].forEach((query) => query.addEventListener("change", stage));
  }

  // ---- Por dentro: leque de telas ----
  // As telas moram numa roda, e "at" diz onde ela está: 2 = a terceira tela na frente; 2,5 = a meio
  // caminho da quarta. A pose de cada aparelho depende só da distância dele até a frente. Por isso o
  // mesmo desenho serve para girar sozinho, para seguir o dedo e para mudar de ideia no meio do giro.
  // O navegador anima transform e opacity na placa de vídeo; o JS só entrega o caminho pronto.
  const inside = $("[data-inside]");
  if (inside) {
    const fan = $("[data-fan]", inside);
    const phones = $$(".device", fan);
    const strip = $("[role=tablist]", inside);
    const count = phones.length;
    const mod = (n) => ((n % count) + count) % count;
    const wrap = (n) => mod(n + count / 2) - count / 2; // a volta mais curta
    const between = (n) => Math.min(1, Math.max(0, n));
    const soft = (k) => k * k * (3 - 2 * k);

    // "o" é a distância até a frente: 0 = na frente, 1 = vizinho da direita, -2 = o de fora, à esquerda.
    // Quem sai abre caminho depressa; quem chega espera ao lado e só então entra. Na metade do caminho
    // os dois estão lado a lado, sem se tocar: é nesse instante que trocam de camada.
    // As poses de repouso são as mesmas de landing.css, seção 3.
    const pose = (o) => {
      const side = Math.sign(o);
      const one = between(Math.abs(o));
      const two = soft(between(Math.abs(o) - 1));
      const three = between(Math.abs(o) - 2);
      const near = side * (1 - two) * (1 - (1 - one) ** 2.5 + 0.4 * one * one * (1 - one));
      const tilt = side * 5 * (one ** 1.6 + two);
      const size = 1 - 0.12 * (1 - (1 - one) ** 2) - 0.12 * two - 0.1 * three;
      // no meio do caminho o aparelho vira de lado, como quem está na borda de uma roda; parado, fica de frente
      const yaw = side * 80 * one * (1 - one);
      return {
        transform: `translateX(calc(var(--near) * ${near.toFixed(4)} + var(--far) * ${(side * two).toFixed(4)})) perspective(1400px) rotateY(${yaw.toFixed(3)}deg) rotate(${tilt.toFixed(3)}deg) scale(${size.toFixed(4)})`,
        opacity: 1 - between(three * 2),
        zIndex: Math.max(1, 4 - Math.round(Math.abs(o))),
        veil: 0.34 * one + 0.28 * two,
      };
    };

    let goal = 0; // a tela escolhida, sem dar a volta: depois da oitava vem 8, não 0
    let at = 0; // onde a roda está, parada ou na mão
    let spin = null; // o giro em andamento
    const place = () => (spin ? spin.from + (spin.to - spin.from) * spin.ease(between((spin.moves[0].currentTime ?? 0) / spin.time)) : at);
    const stop = () => {
      at = place();
      spin?.moves.forEach((move) => move.cancel());
      spin = null;
    };
    // segura a roda em um lugar qualquer, enquanto o dedo arrasta
    const hold = (next) => {
      at = next;
      phones.forEach((phone, i) => {
        const { veil, ...look } = pose(wrap(i - at));
        Object.assign(phone.style, look, { visibility: look.opacity ? "visible" : "hidden" });
        phone.style.setProperty("--veil", veil);
      });
    };
    const veils = "KeyframeEffect" in window && "pseudoElement" in KeyframeEffect.prototype;
    const glide = (k) => 1 - (1 - k ** 1.8) ** 3; // parte logo e pousa devagar
    const flick = (k) => 1 - (1 - k) ** 3; // continua a velocidade do dedo
    // gira até a tela escolhida, a partir de onde estiver
    const roll = (ease) => {
      stop();
      phones.forEach((phone) => phone.removeAttribute("style"));
      const from = at;
      const steps = Math.abs(goal - from);
      if (reduceMotion || !fan.animate || !steps) return void (at = goal);
      const time = Math.min(1700, (ease === flick ? 650 : 1000) + 260 * Math.max(0, Math.ceil(steps) - 1));
      const last = Math.round(time / 32);
      const path = Array.from({ length: last + 1 }, (_, i) => from + (goal - from) * ease(i / last));
      const moves = phones.flatMap((phone, i) => {
        const poses = path.map((spot) => pose(wrap(i - spot)));
        if (poses.every(({ opacity }) => !opacity)) return [];
        const layers = [
          phone.animate(poses.map(({ transform, opacity }) => ({ transform, opacity })), time),
          phone.animate(poses.map(({ zIndex }) => ({ zIndex, visibility: "visible" })), time),
        ];
        if (veils) layers.push(phone.animate(poses.map(({ veil }) => ({ opacity: veil })), { duration: time, pseudoElement: "::after" }));
        return layers;
      });
      spin = { from, to: goal, time, ease, moves };
      moves[0].onfinish = stop;
    };

    const turn = (on) => inside.classList.toggle("is-turning", on);
    let opened = false;
    let byClock = false;
    let ease = glide;
    const tabs = setupTabs(inside, {
      onChange: (index, tab) => {
        goal += wrap(index - mod(goal));
        phones.forEach((phone, i) => {
          const offset = wrap(i - index);
          phone.dataset.offset = offset;
          phone.setAttribute("aria-hidden", String(offset !== 0));
        });
        if (!byClock) turn(false);
        // na abertura não há o que girar, e ler medidas aqui obrigaria o navegador a montar a página duas vezes
        if (!opened) return;
        roll(ease);
        // no celular, traz a aba escolhida para o meio da fila sem mexer na página
        strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      },
    });
    opened = true;

    // Dedo ou mouse: a tela da frente acompanha 1 para 1; ao soltar, a roda termina o caminho.
    let drag = null;
    let dragged = false;
    fan.addEventListener("dragstart", (event) => event.preventDefault());
    fan.addEventListener("pointerdown", (event) => {
      dragged = false;
      if (event.isPrimary && !event.button) drag = { x: event.clientX, last: event.clientX, time: event.timeStamp, speed: 0, reach: phones[0].offsetWidth * 0.56 };
    });
    fan.addEventListener("pointermove", (event) => {
      if (!drag) return;
      const distance = event.clientX - drag.x;
      if (!dragged) {
        if (Math.abs(distance) < 8) return;
        dragged = true;
        turn(false);
        stop();
        drag.from = at;
        fan.setPointerCapture(event.pointerId);
      }
      const lapse = event.timeStamp - drag.time;
      if (lapse > 0) drag.speed = 0.6 * ((event.clientX - drag.last) / lapse) + 0.4 * drag.speed;
      drag.last = event.clientX;
      drag.time = event.timeStamp;
      hold(drag.from - Math.sign(distance) * (1 - (1 - between(Math.abs(distance) / drag.reach)) ** 0.4));
    });
    const drop = (event) => {
      if (!drag) return;
      const { speed, time } = drag;
      drag = null;
      if (!dragged) return;
      const flicked = Math.abs(speed) > 0.3 && event.timeStamp - time < 80; // dedo que parou antes de soltar não arremessa
      const lean = Math.abs(at - goal) > 0.18 ? Math.sign(at - goal) : 0; // passou de uns 40% do caminho: troca
      const next = event.type === "pointercancel" ? goal : goal + (flicked ? -Math.sign(speed) : lean);
      ease = flick;
      if (next === goal) roll(ease);
      else tabs.select(mod(next));
      ease = glide;
    };
    fan.addEventListener("pointerup", drop);
    fan.addEventListener("pointercancel", drop);
    // o clique que vem no fim de um arraste não conta como toque
    fan.addEventListener("click", (event) => dragged && event.stopPropagation(), true);
    phones.forEach((phone, i) => phone.addEventListener("click", () => tabs.select(i)));

    if (hasObserver && !reduceMotion) {
      const button = $("[data-turn]", inside);
      let paused = false; // a pessoa pediu para parar no botão
      button.hidden = false;
      button.addEventListener("click", () => {
        paused = inside.classList.contains("is-turning");
        turn(!paused);
      });
      strip.addEventListener("pointerdown", () => turn(false));
      strip.addEventListener("animationend", () => {
        byClock = true;
        tabs.select(tabs.current + 1);
        byClock = false;
      });
      // fora da tela o relógio espera; quem volta à seção encontra o leque girando de novo
      turn(true);
      new IntersectionObserver(
        ([entry]) => {
          inside.classList.toggle("is-away", !entry.isIntersecting);
          if (!entry.isIntersecting && !paused) turn(true);
        },
        { threshold: 0.3 },
      ).observe(fan);
    }
  }

  // ---- WhatsApp: quatro exemplos ----
  const talk = $("[data-talk]");
  if (talk) {
    const pick = $("[role=tablist]", talk);
    const turn = (on) => talk.classList.toggle("is-turning", on);
    let byClock = false;
    const tabs = setupTabs(talk, {
      onChange: () => { if (!byClock) turn(false); },
      onPick: show,
    });
    if (hasObserver && !reduceMotion) {
      const button = $("[data-turn]", talk);
      let paused = false;
      if (button) {
        button.hidden = false;
        button.addEventListener("click", () => {
          paused = talk.classList.contains("is-turning");
          turn(!paused);
        });
      }
      pick.addEventListener("pointerdown", () => turn(false));
      pick.addEventListener("animationend", (event) => {
        if (event.animationName !== "turn") return;
        byClock = true;
        tabs.select(tabs.current + 1);
        byClock = false;
      });
      // fora da tela o relógio espera; quem volta à seção encontra os exemplos girando de novo
      turn(true);
      new IntersectionObserver(
        ([entry]) => {
          talk.classList.toggle("is-away", !entry.isIntersecting);
          if (!entry.isIntersecting && !paused) turn(true);
        },
        { threshold: 0.25 },
      ).observe(talk);
    }
  }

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

  // ---- PWA: registra o Service Worker depois da carga para nunca atrasar a abertura ----
  if (
    "serviceWorker" in navigator &&
    (window.location.protocol === "https:" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* ambiente sem suporte ou bloqueio local: a página segue normal */
      });
    });
  }
})();
