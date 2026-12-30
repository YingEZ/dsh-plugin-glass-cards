# dsh-plugin-glass-cards

Frosted-glass plugin cards for DeepSeek Harness.

## What it does

- Gives the plugin entries in **Plugins** (installed, built-in and experimental) and the
  **Discover** tab the same glass material the host menus use: translucent fill
  (`--dsw-specific-menu`), background blur (`--dsw-menu-backdrop-filter`), a soft top
  sheen, a brighter hairline rim and a gentle layered shadow.
- Clears solid inline-code / identifier backgrounds inside plugin pages, Discover details
  and the install build-approval list — including backgrounds added by third-party themes —
  so component ids and package names sit directly on the page.
- Client-only and dependency-free: one small stylesheet injected by a Client plugin.

## Install

Requires DeepSeek Harness with the bundle install flow enabled. To install from Discover,
first turn on the experimental **Custom plugin indexes** bundle under
**Plugins → Experimental**; the **Discover** tab then becomes available.

1. Get the package into the profile: add this repository as a plugin index source
   (`git+https://github.com/YingEZ/dsh-plugin-glass-cards.git`) and install it from Discover,
   or run `dsh plugin --profile web add <path-to-this-directory>` (replace `web` with your
   profile name) / use **Plugins → Add plugin**.
2. Reload the Web UI.

## Compatibility

The stylesheet keys on the data attributes the plugin page publishes:
`data-plugin-package`, `data-plugin-item`, `data-market-entry`, `data-plugin-highlight`,
`data-plugin-panel` and `data-install-approval`. It does not depend on hashed class names.
If a future DSH release renames one of those attributes, the matching rule simply stops
applying; nothing else breaks.

Tested on DeepSeek Harness 0.4.0-rc.1 and 0.4.0-rc.2.

## Disable

Turn **Glass plugin cards** off in **Plugins**, or remove the bundle. The original look
returns immediately.

## License

MIT

---

## 中文说明

给 DeepSeek Harness 的插件页和发现页换上菜单同款的毛玻璃表面。

- **插件** 页（已安装、内置和实验性条目）和 **发现** 标签页里的插件卡片，统一使用宿主的毛玻璃材质：
  `--dsw-specific-menu` 半透明底色、`--dsw-menu-backdrop-filter` 背景模糊，再叠一层顶部柔光、
  更清楚的细边和柔和的层次阴影。
- 去掉插件页、发现页详情和安装审批列表里代码与标识文字的实心背景框（包括第三方主题加的背景），
  让包名和组件 id 直接落在页面上。
- 纯 Client 插件，没有依赖，只注入一份样式表。

### 安装

需要带 bundle 安装流程的 DeepSeek Harness。想从「发现」安装，请先在 **插件 → 实验性** 中启用
**自定义插件索引**，之后会出现「发现」标签页。

1. 从插件市场安装：把本仓库地址 `git+https://github.com/YingEZ/dsh-plugin-glass-cards.git`
   加为发现页的索引源，然后安装；也可以运行 `dsh plugin --profile web add <本目录>`
   （把 `web` 换成你的 profile 名），或在 **插件 → 添加插件** 里选择本目录。
2. 重新加载 Web 界面。

### 兼容性

选择器依赖插件页公开的数据属性（`data-plugin-package`、`data-plugin-item`、`data-market-entry`、
`data-plugin-highlight`、`data-plugin-panel`、`data-install-approval`），不用哈希类名；未来版本
如果改了属性名，对应规则只会失效，不会报错。颜色全部取自宿主主题变量，跟随明暗主题。
已在 DeepSeek Harness 0.4.0-rc.1 和 0.4.0-rc.2 上测试。

### 关闭

在 **插件** 里关掉「插件卡片毛玻璃」，或移除这个 bundle，界面立刻恢复原样。

### 许可

MIT
