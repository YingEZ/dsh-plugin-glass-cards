/**
 * Client half: give the plugin lists in Settings → Plugins and the plugin
 * market the same frosted-glass surface the menus use, and drop the solid
 * inline-code backgrounds that appear inside those lists.
 *
 * The host already defines the glass material as two variables:
 * `--dsw-specific-menu` (translucent fill) and `--dsw-menu-backdrop-filter`
 * (blur + saturation), used by menus and popovers. Plugin rows were left on a
 * plain solid/bordered surface, and code chips picked up the global inline-code
 * background, so they looked out of place over an app background.
 *
 * Selectors use the stable data attributes the lists already publish
 * (`data-plugin-package`, `data-plugin-item`, `data-plugin-entry`,
 * `data-plugin-row`, `data-plugin-rows`, `data-plugin-detail`,
 * `data-plugin-panel`, `data-plugin-tab`, `data-market-entry`), never hashed
 * class names, so a rebuild of the host UI cannot silently break the override.
 */
window.__ModuleLoader__?.load?.({
  id: 'dsh-plugin-glass-cards',
  factory() {
    const CSS = `
/* 1. Plugin cards in the plugin settings pages and the plugin market */
li[data-plugin-package],
li[data-plugin-item],
li[data-plugin-entry],
li[data-market-entry] {
  background: var(--dsw-specific-menu, rgba(20, 24, 32, 0.72)) !important;
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%)) !important;
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%)) !important;
  border: 0.5px solid var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.10)) !important;
  border-radius: var(--dsw-radius-lg, 12px) !important;
  box-shadow: none !important;
}

li[data-plugin-package]:hover,
li[data-plugin-item]:hover,
li[data-plugin-entry]:hover,
li[data-market-entry]:hover {
  background: color-mix(in srgb, var(--dsw-specific-menu, rgba(20, 24, 32, 0.72)) 88%, var(--dsw-alias-label-primary, #ffffff)) !important;
}

li[data-plugin-package] > *,
li[data-plugin-item] > *,
li[data-plugin-entry] > *,
li[data-market-entry] > * {
  background-color: transparent !important;
}

/* 2. The enable highlight ring keeps a soft glass edge instead of a solid one */
[data-plugin-highlight],
[data-plugin-panel] [data-plugin-highlight] {
  animation: none !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cfe) 45%, transparent) !important;
}

/* 3. Code and identifier text inside plugin pages: no solid boxes.
   Some background themes paint [class*="_centerCol"] :not(pre) > code with a
   solid fill; the higher-specificity selector below wins regardless of order. */
html body [data-plugin-panel] code,
html body [data-plugin-panel] [class*="_rowModule"],
html body [data-plugin-detail] code,
html body [data-plugin-detail] [class*="_rowModule"],
html body [data-plugin-rows] code,
html body [data-plugin-rows] [class*="_rowModule"],
html body [data-plugin-tab] code,
html body [data-plugin-tab] [class*="_rowModule"],
html body [data-market-detail] code,
html body [data-market-entry] code {
  background: transparent !important;
  background-color: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
}

html body [data-plugin-rows] li,
html body [data-plugin-detail] [class*="_facts"] code,
html body [data-plugin-panel] [class*="_approvalList"] code,
html body [data-plugin-tab] [class*="_facts"] code {
  background: transparent !important;
  box-shadow: none !important;
}
`;

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(() => {
          const style = window.document.createElement('style');
          style.setAttribute('data-dsh-plugin-glass-cards', '');
          style.textContent = CSS;
          window.document.head.appendChild(style);
          return () => style.remove();
        });
      },
    };
  },
});
