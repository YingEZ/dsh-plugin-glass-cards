# dsh-plugin-glass-cards

Frosted-glass plugin cards for DeepSeek Harness.

中文说明见下。

## What it does

- Gives the plugin cards in **Settings → Plugins** and the **plugin market (Discover)** the same
  glass material the host menus use: translucent fill (`--dsw-specific-menu`),
  background blur (`--dsw-menu-backdrop-filter`) and a hairline border.
- Removes the solid inline-code / identifier backgrounds inside plugin detail pages, so
  component ids and package names no longer sit on dark bars.
- Client-only and dependency-free: one small stylesheet injected by a Client plugin.

## Install

Requires DeepSeek Harness with the bundle install flow enabled.

1. Get the package into the profile: install it from the plugin market, or run
   `dsh plugin install <path-to-this-directory>` / use **Plugins → Add plugin** with this folder.
2. Reload the Web UI.

## Compatibility

The stylesheet keys on the stable data attributes the plugin lists publish
(`data-plugin-package`, `data-plugin-item`, `data-plugin-entry`, `data-plugin-row`,
`data-plugin-rows`, `data-plugin-detail`, `data-plugin-panel`, `data-plugin-tab`,
`data-market-entry`). If a future DSH release renames one of those attributes the matching
rule simply stops applying; nothing else breaks.

The plugin uses the host theme variables, so it follows the active light/dark theme and does
not depend on a custom theme being installed.

## Disable

Turn **Glass plugin cards** off in **Plugins**, or remove the bundle. The original look
returns immediately (the stylesheet lives in a single `<style>` element that is removed on
unload).

## License

MIT
