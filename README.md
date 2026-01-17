# 待办事项应用

一个基于 TypeScript 的待办事项管理应用，可以直接在浏览器中运行。

## 功能特点

- ✅ 添加新的待办事项
- ✅ 标记完成/未完成
- ✅ 删除待办事项
- ✅ 过滤显示（全部/未完成/已完成）
- ✅ 清除已完成事项
- 💾 数据本地存储（localStorage）
- 📱 响应式设计

## 使用方法

### 方式一：直接使用（推荐）

1. 确保已安装 Node.js
2. 在项目根目录运行：
   ```bash
   npm install
   npm run build
   ```
3. 直接在浏览器中打开 `index.html` 文件

### 方式二：使用本地服务器

如果你想在开发时使用热重载，可以：

```bash
# 安装全局 TypeScript
npm install -g typescript

# 编译 TypeScript
tsc --watch

# 使用简单的 HTTP 服务器（需要安装 http-server）
npx http-server
```

或者使用 VS Code 的 Live Server 插件。

## 项目结构

```
├── index.html          # 入口 HTML 文件
├── styles.css          # 样式文件
├── tsconfig.json       # TypeScript 配置
├── src/
│   └── app.ts          # 应用主逻辑
└── dist/               # 编译输出目录
    └── app.js          # 编译后的 JavaScript 文件
```

## 技术栈

- TypeScript
- 原生 JavaScript (ES6+)
- CSS3
- HTML5

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 许可证

MIT
