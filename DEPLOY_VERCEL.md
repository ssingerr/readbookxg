# Vercel 部署指南（跨 Wi-Fi 访问）

## 目标
把本项目部署到 Vercel，拿到一个公网网址，任意网络都能访问。

## 1. 推送到 GitHub
在项目目录执行：

```bash
git init
git add .
git commit -m "init: yuanshao demo"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```

## 2. 在 Vercel 导入项目
1. 打开 [Vercel](https://vercel.com/) 并登录。
2. 点击 `Add New...` -> `Project`。
3. 选择你刚推送的 GitHub 仓库。
4. Framework 选择 `Next.js`（通常会自动识别）。

## 3. 配置环境变量
在 Vercel 项目 `Settings` -> `Environment Variables` 添加：

- `OPENAI_MODEL`（例如 `gpt-4.1-mini` 或 `deepseek-chat`）
- `OPENAI_API_KEY`（使用 OpenAI 模型时必填）
- `DEEPSEEK_API_KEY`（使用 DeepSeek 模型时建议填写）

说明：
- 当 `OPENAI_MODEL` 以 `deepseek` 开头时，后端会自动走 DeepSeek 接口。
- 否则走 OpenAI 接口。

## 4. 部署并访问
1. 点击 `Deploy`。
2. 构建完成后获得 `https://<project>.vercel.app`。
3. 这个地址可在不同 Wi-Fi、手机 4G/5G、异地网络直接访问。

## 5. 后续更新
每次本地改完代码后：

```bash
git add .
git commit -m "feat: xxx"
git push
```

Vercel 会自动重新部署。

## 6. 可选：绑定自定义域名
在 `Settings` -> `Domains` 添加你的域名（如 `sanguo.example.com`），按提示配置 DNS 即可。
