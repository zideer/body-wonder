# BodyWonder · 奇妙人体探险家

> 探索身体里的奇妙世界！

面向儿童的人体科学探索平台，包含 12 大主题馆、96+ 知识章节、50+ 互动问答、12+ 家庭科学实验，以及可点击的人体探索地图、胚胎成长时间轴、食物旅行记和人体知识闯关四大核心互动功能。

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

## 部署

项目已配置 GitHub Pages 自动部署（`.github/workflows/deploy.yml`）。

1. 推送代码到 `main` 分支
2. 仓库 Settings → Pages → Source 设为 GitHub Actions
3. 等待 Actions 完成

访问地址：https://zideer.github.io/body-wonder/

> 使用 HashRouter 路由，兼容 GitHub Pages 子路径静态托管。Vite `base` 已设为 `/body-wonder/`。

## 技术栈

- React 18 + TypeScript
- Vite 5
- React Router 6（HashRouter）
- 纯 CSS 设计系统（无 UI 框架依赖）

## 内容原则

- 科学准确：器官结构、位置、连接关系参考权威医学与生命科学资料
- 适龄表达：生殖与宝宝诞生内容采用科学、自然、非色情的教育方式
- 每篇文章附带「参考资料」栏目
- 插画采用内联 SVG 与本地图标，完全本地化，无外部图片依赖
