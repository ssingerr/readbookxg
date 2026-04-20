# 三国行迹：袁绍篇（MVP）

一个基于 Next.js 的三栏 Demo：左侧路线、中心地图、右侧事件卡片 + AI 讲解。

## 启动

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

填写 `.env.local`：

```bash
OPENAI_API_KEY=你的key
OPENAI_MODEL=gpt-4.1-mini
# 如果你用 deepseek-chat，建议额外配置：
DEEPSEEK_API_KEY=你的deepseek_key
```

说明：
- 当 `OPENAI_MODEL` 以 `deepseek` 开头（如 `deepseek-chat`）时，后端会自动走 DeepSeek 接口。
- 其他模型走 OpenAI Responses API。

3. 启动开发服务器

```bash
npm run dev
```

打开 `http://localhost:3000`。

## 地图底图替换

当前使用演示底图文件：

- `public/maps/han-late-map.svg`

你可以把它替换成“东汉末全图”的高清图（推荐同名覆盖），路线点位会继续按百分比坐标叠加显示。

## 多设备访问（同一局域网）

1. 本机启动：

```bash
npm run dev:host
```

2. 查本机 IP（例如 `192.168.1.8`），其他设备访问：

```text
http://192.168.1.8:3000
```

注意：
- 手机和电脑需在同一 Wi-Fi。
- 如果访问不到，检查系统防火墙是否拦截 3000 端口。

## 公网访问（推荐部署）

最简单方式：部署到 Vercel。

1. 把项目推到 GitHub。
2. 在 Vercel 导入仓库并部署。
3. 在 Vercel 环境变量配置：
   - `OPENAI_MODEL`
   - `OPENAI_API_KEY`（OpenAI 模型）
   - `DEEPSEEK_API_KEY`（DeepSeek 模型）
4. 部署完成后会得到公网 URL，可在任意设备访问。

完整步骤见：

- `DEPLOY_VERCEL.md`

## 已实现功能

- 袁绍 7 站路线展示
- 地图节点高亮与点击联动
- 右侧地点卡片展示（时间/摘要/重要性/相关人物）
- AI 自由输入提问 + 固定 6 个追问按钮
- `/api/ask` 同时支持 OpenAI / DeepSeek（按模型名自动切换）

## 组件结构

- `src/components/CharacterHeader.tsx`
- `src/components/RouteList.tsx`
- `src/components/MapView.tsx`
- `src/components/EventPanel.tsx`

## 数据文件

- `src/data/yuanshao.ts`
