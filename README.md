# 三国行迹：袁绍篇

一个读书笔记式的记录这个三国这段历史。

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


