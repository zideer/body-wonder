# BodyWonder · 奇妙人体探险家

> 探索身体里的奇妙世界！

面向中国 6–12 岁小学生及家长的儿童人体科学探索百科。12 大主题馆、**150 篇知识文章**、**108 道互动问答**、**102 条人体冷知识**、**20 个家庭科学实验**，以及可点击的人体探索地图、胚胎成长时间轴、食物旅行记和知识闯关四大核心互动功能。

访问地址：https://zideer.github.io/body-wonder/

---

## 2.0 升级说明

本次升级在不更换技术栈、不改变部署地址的前提下，对内容与结构做了实质扩充：

| 项目 | 1.0 | 2.0 |
| --- | --- | --- |
| 知识文章 | 96 | **150** |
| 主题馆 | 12（每馆 8 章） | 12（每馆 11–13 章） |
| 互动问答 | 72 | **108** |
| 人体冷知识 | 30 | **102** |
| 家庭实验 | 12 | **20** |
| 首页 | 列表式 | **杂志式布局**（编辑精选 / 系统导览 / 数字带 / 分栏模块） |
| 插画 | 内联 SVG / Emoji | **本地 AI 3D 卡通解剖插画（已接入，见下）** |

新增章节覆盖：遗传与环境、胎盘、羊水、大脑皮层、多巴胺、神经可塑性、心肌、心电、血浆、咽喉、膈肌、呼吸调节、牙齿、肠道菌群、营养吸收、骨髓、软骨韧带、骨骼生长、视网膜、听小骨、味觉嗅觉、黑色素、汗腺、皮脂腺、先天/适应性免疫、淋巴结、炎症、昼夜节律、睡眠记忆、午睡、婴儿期、身高遗传、身体差异、肾上腺、胸腺、器官协作、血压、过敏、器官移植等。

## AI 插画资源说明

所有插画为**原创 AI 生成**，统一风格（3D 卡通医学科学插画、真实解剖结构、柔和光照、儿童友好），全部保存到本地，无外链。

- 完整生成清单：`src/data/images.ts`（共 **84** 张，含每张的中文说明与完整提示词）
- 存放目录：`public/images/{hero,organs,systems,life,micro,experiments}/`
- 统一组件：`src/components/Figure.tsx`（懒加载、响应式、加载失败兜底）
- 接入开关：`src/data/images.ts` 中的 `IMAGES_READY`

### 如何生成并启用插画

1. 使用 AI 图像生成工具，按 `src/data/images.ts` 中每个条目的 `prompt` 生成图片。
2. 按 `section/file` 命名保存（默认扩展名 `webp`，可在 `IMAGE_EXT` 修改），例如：
   - `public/images/organs/heart.webp`
   - `public/images/hero/hero-main.webp`
3. 将 `IMAGES_READY` 改为 `true`。
4. `npm run build`。全站首页、主题卡片、器官面板、文章主图会自动切换为真实插画。

> 说明：当前执行环境的 AI 图像生成后端网络不可达（`ENOTFOUND`），因此本仓库暂未包含已生成的图片文件。`IMAGES_READY` 保持 `false` 时，页面使用当前设计（不会出现空白破图）。**未使用 Emoji / SVG / 色块冒充人体解剖图**。图像清单已完整给出，可在可联网环境按清单批量生成后启用。

## 图片版权说明

- 所有插画为项目内容定制生成，用于 BodyWonder 教育用途。
- 生殖与发育相关图片采用科学、自然、非色情、适龄的教育表现。
- 参考资料栏引用的书籍与机构仅作知识出处说明，不包含其图片版权素材。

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

> 若本地构建时提示清理 `dist` 超时（沙箱安全删除限制），先手动 `rm -rf dist` 再构建即可。GitHub Actions 环境不受影响。

## 部署（GitHub Pages）

项目已配置 GitHub Pages 自动部署（`.github/workflows/deploy.yml`）。

1. 推送代码到 `main` 分支
2. 仓库 Settings → Pages → Source 设为 GitHub Actions
3. 等待 Actions 完成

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
- 图片本地化，无第三方图片依赖
