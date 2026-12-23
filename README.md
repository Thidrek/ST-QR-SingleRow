# ST-QR-SingleRow（快捷栏单排横滑）

将 SillyTavern / TauriTavern 底部 `#qr--bar` 中由各脚本、预设与快捷回复生成的多个按钮组自动合并为紧凑单排，支持：
- **手机端**：手指直接左右滑动选择，不占聊天视野；
- **电脑端**：鼠标悬停在快捷栏上直接滚轮即可横向滑动；
- **零侵入**：纯 CSS 布局 + 轻量滚轮监听，不修改任何主题文件，也不影响酒馆助手、小白X、Lily Memory 等插件按钮事件。

## 安装方式

### 方式一：酒馆内直接粘贴链接安装（推荐）
打开酒馆右上角 **扩展（Extensions）** -> **安装扩展（Install extension）**，粘贴下方 Git 地址安装并刷新页面：

```text
https://github.com/Thidrek/ST-QR-SingleRow
```

### 方式二：手动解压安装
将整个 `ST-QR-SingleRow` 文件夹解压放入酒馆第三方扩展目录后重启或刷新页面即可：
- SillyTavern：`data/default-user/extensions/third-party/` 或 `public/scripts/extensions/third-party/`
- TauriTavern：`data/extensions/third-party/`
