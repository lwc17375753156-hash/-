# 创造星球 · Creative Planet（MVP 高保真前端）

面向 8-12 岁儿童的 AI 创造力成长平台 Demo。当前为**纯前端 Mock 版本**，所有数据来自 `lib/mock-data.ts`，未接入真实 AI/数据库，可直接用于演示。

## 快速开始

```bash
npm install
npm run dev
```

打开 http://localhost:3000

生产构建：

```bash
npm run build
npm run start
```

推荐直接部署到 **Vercel**（零配置）。

## 页面 / 路由

| 路由 | 页面 |
|---|---|
| `/` | 首页（Hero 星球、我的创造宇宙统计、本月挑战） |
| `/create` | 开始创造（上传作品 / 我有一个想法 / 灵感推荐） |
| `/coach` | AI 创造教练聊天（观察→想象→关联→冲突→解决→表达，6 轮） |
| `/character` | 角色生成结果页 |
| `/story` | 绘本式故事阅读（左右翻页） |
| `/universe` | 我的创造宇宙（角色 / 故事 / 世界 三个 Tab） |
| `/profile` | 个人中心 |

## 设计说明

- **签名视觉元素**：首页的“漂浮星球” —— 星球被机器人、小龙、火箭、植物四个创造物环绕公转，呼应“一个想法长成一个世界”的产品主题，色彩、字体、圆角均严格遵循品牌规范（Primary #6C63FF / Secondary #4DABF7 / Accent #FFD43B，16-24px 圆角，柔和阴影）。
- **AI 头像**：没有使用机器人 / ChatGPT 头像，而是设计了一个简单的“宇宙探索精灵”头像（渐变光环 + 表情），全站统一使用。
- **图标**：正式 UI 图标统一使用 Lucide，Emoji 仅用于插画 / 角色 / 世界的装饰性展示。
- **字体**：Noto Sans SC（通过 Google Fonts CDN 引入，`app/layout.tsx` 中的 `<link>`；正式部署环境需要能访问 `fonts.googleapis.com`，本沙盒构建环境网络受限未做本地校验，但语法已验证）。

## 后续接入预留

- `app/coach/page.tsx` 中的问答流程当前使用 `lib/mock-data.ts` 里的固定问题（6 轮：观察/想象/关联/冲突/解决/表达），后续可直接替换为 OpenAI API 流式调用。
- `app/character` / `app/story` 的角色与故事数据结构（`Character` / `Story` 类型）已按照未来接入图片生成模型 / 绘本生成模型的字段设计（能力、性格、梦想、喜欢、害怕等），可直接替换 mock 数据源为真实生成结果。
- 用户体系与数据持久化预留 Supabase 接入位置（当前"加入创造宇宙"仅为前端 state，未持久化）。

## 目录结构

```
app/
  layout.tsx        根布局 + 字体引入
  page.tsx           首页
  create/page.tsx     开始创造
  coach/page.tsx      AI 创造教练
  character/page.tsx  角色生成
  story/page.tsx      故事阅读
  universe/page.tsx   创造宇宙
  profile/page.tsx    个人中心
components/
  PlanetHero.tsx      签名漂浮星球组件
  CoachAvatar.tsx     宇宙探索精灵头像
  CreativeProgress.tsx 创造进度条（观察→表达）
  ui/                 Button / Card / BackHeader 基础组件
lib/
  mock-data.ts        角色 / 故事 / 世界 / 问题等 Mock 数据
  utils.ts            classnames 工具
```
