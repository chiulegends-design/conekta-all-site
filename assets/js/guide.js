// Guia do design system: preenche as amostras lendo os tokens direto do CSS,
// para o guia nunca divergir do código.
(() => {
  const colorRoles = [
    "ground", "surface", "surface-raised", "fill-1", "fill-2",
    "text", "text-muted", "text-placeholder", "text-disabled", "accent-text",
    "border", "border-hover", "border-strong", "divider",
    "tint-hover-soft", "tint-hover", "tint-selected", "tint-pressed",
    "primary", "primary-hover", "primary-pressed", "on-primary", "focus",
    "success", "success-bg", "success-text",
    "warn", "warn-bg", "warn-text",
    "danger", "danger-bg", "danger-text",
  ];

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  document.querySelectorAll("[data-swatches]").forEach((host) => {
    const styles = getComputedStyle(host);
    colorRoles.forEach((role) => {
      const value = styles.getPropertyValue(`--color-${role}`).trim();
      if (!value) return;
      const row = el("div", "swatch");
      const chip = el("span", "swatch__chip");
      chip.style.backgroundColor = `var(--color-${role})`;
      const name = el("span", "swatch__name", role);
      name.append(el("span", "swatch__value", value));
      row.append(chip, name);
      host.append(row);
    });
  });

  const px = (value) => `${Math.round(parseFloat(value) * 10) / 10}px`;

  document.querySelectorAll("[data-type-meta]").forEach((meta) => {
    const sample = meta.previousElementSibling;
    if (!sample) return;
    const s = getComputedStyle(sample);
    const family = s.fontFamily.split(",")[0].replaceAll('"', "").replace(" Variable", "");
    meta.textContent = `${meta.dataset.typeMeta} · ${family} ${s.fontWeight} · ${px(s.fontSize)} / ${px(s.lineHeight)}`;
  });

  document.querySelectorAll("[data-scale]").forEach((host) => {
    host.dataset.scale.split(",").forEach((token) => {
      const name = token.trim();
      const row = el("div", "scale__row");
      const probe = el("span", "scale__bar");
      probe.style.width = `var(${name})`;
      const label = el("span", "guide-meta");
      row.append(label, probe);
      host.append(row);
      label.textContent = `${name.replace("--", "")} · ${px(getComputedStyle(probe).width)}`;
    });
  });
})();
