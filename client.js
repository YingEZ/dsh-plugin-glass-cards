/**
 * Client half: give the plugin entries in the Plugins page and the Discover
 * tab the same frosted-glass surface the menus use, and clear the solid
 * inline-code backgrounds inside plugin pages and the install approval list.
 *
 * The host already defines the glass material as two variables:
 * `--dsw-specific-menu` (translucent fill) and `--dsw-menu-backdrop-filter`
 * (blur + saturation), used by menus and popovers. Plugin rows were left on a
 * plain solid/bordered surface, and code chips picked up the global inline-code
 * background (or a background theme's override), so they looked out of place
 * over an app background.
 *
 * The surface layers a soft specular sheen, a brighter rim and a gentle shadow
 * over that material. `light-dark()` follows the host's color scheme, while the
 * base fill, blur, border family and radius still come from host variables.
 *
 * Selectors use the data attributes the plugin page publishes
 * (`data-plugin-package`, `data-plugin-item`, `data-market-entry`,
 * `data-plugin-highlight`, `data-plugin-panel`, `data-install-approval`), not
 * hashed class names, so a rebuild of the host UI cannot silently break them.
 * Plugin entries may be block elements or list items, so no tag is assumed.
 */
window.__ModuleLoader__?.load?.({
  id: 'dsh-plugin-glass-cards',
  factory() {
    const CSS = `
/* 1. Plugin entries in the Plugins page and cards in Discover.
   Plugin rows are block elements and Discover cards are list items, so key on
   the published data attributes, not a tag name. */
[data-plugin-package],
[data-plugin-item],
[data-market-entry] {
  background-color: var(--dsw-specific-menu, rgba(20, 24, 32, 0.72)) !important;
  background-image:
    linear-gradient(135deg, light-dark(rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0.10)) 0%, light-dark(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0)) 36%, light-dark(rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0.02)) 100%),
    linear-gradient(180deg, light-dark(rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0.02)), transparent 60%) !important;
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%)) !important;
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(40px) saturate(150%)) !important;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.10)) !important;
  border-radius: var(--dsw-radius-lg, 12px) !important;
  box-shadow:
    inset 0 1px 0 0 light-dark(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.18)),
    inset 0 0 0 1px light-dark(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.05)),
    0 1px 2px light-dark(rgba(15, 17, 21, 0.06), rgba(0, 0, 0, 0.35)),
    0 8px 22px light-dark(rgba(15, 17, 21, 0.10), rgba(0, 0, 0, 0.30)) !important;
}

[data-plugin-package]:hover,
[data-plugin-item]:hover,
[data-market-entry]:hover {
  background-color: color-mix(in srgb, var(--dsw-specific-menu, rgba(20, 24, 32, 0.72)) 88%, var(--dsw-alias-label-primary, #ffffff)) !important;
}

/* 2. The enable highlight ring keeps a soft glass edge instead of a solid one */
[data-plugin-highlight] {
  animation: none !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #4d7cfe) 45%, transparent) !important;
}

/* 3. Code and identifier text: no solid boxes.
   The plugin page root covers installed details, Discover details and the
   inline code added by background themes. The build-approval list lives in a
   body-portaled modal, so it carries its own stable hook. */
html body [data-plugin-panel] code,
html body [data-install-approval] code {
  background: transparent !important;
  background-color: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  padding: 0 !important;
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
