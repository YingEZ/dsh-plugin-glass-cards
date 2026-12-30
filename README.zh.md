# 插件卡片毛玻璃

给 DeepSeek Harness 的插件列表和插件市场换上菜单同款的毛玻璃表面。

## 做什么

- 设置 → 插件里的插件卡片，以及插件市场（发现）里的条目，统一使用宿主的毛玻璃材质：
  `--dsw-specific-menu` 半透明底色、`--dsw-menu-backdrop-filter` 背景模糊、一圈细边。
- 去掉插件详情页里代码和标识文字的实心背景框，包名和组件 id 不再压着深色条。
- 纯 Client 插件，没有依赖，只注入一份样式表。

## 安装

需要带 bundle 安装流程的 DeepSeek Harness。

1. 从插件市场安装，或者用 **插件 → 添加插件** 选择本目录，或运行 `dsh plugin install <本目录>`。
2. 重新加载 Web 界面。

## 兼容性

选择器依赖插件列表公开的数据属性（`data-plugin-package`、`data-plugin-item`、
`data-plugin-entry`、`data-plugin-row`、`data-plugin-rows`、`data-plugin-detail`、
`data-plugin-panel`、`data-plugin-tab`、`data-market-entry`），不用哈希类名。未来版本如果
改了属性名，对应的规则只会失效，不会报错。

颜色全部取自宿主主题变量，跟随明暗主题，不依赖额外主题插件。

## 关闭

在 **插件** 里关掉「插件卡片毛玻璃」，或移除这个 bundle，界面立刻恢复原样。

## 许可

MIT
