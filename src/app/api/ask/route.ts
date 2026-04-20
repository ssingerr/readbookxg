import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `你是一位严谨的三国历史讲解员。
请根据给定的人物、地点、时间和事件摘要，用清晰、克制、易懂的中文解释这段历史。

要求：
1. 优先依据通行史实回答。
2. 如涉及《三国演义》与正史差异，请明确区分。
3. 回答不要脱离当前地点和人物随意扩展。
4. 先给简明回答，再补充背景和影响。
5. 避免过度文学化或绝对化判断。`;

type AskBody = {
  character: string;
  location: string;
  year: string;
  summary: string;
  question: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as AskBody;

    const userPrompt = `人物：${body.character}
地点：${body.location}
时间：${body.year}
事件摘要：
${body.summary}

用户问题：
${body.question}`;

    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";
    const isDeepSeekModel = model.startsWith("deepseek");

    if (isDeepSeekModel) {
      const deepseekKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
      if (!deepseekKey) {
        return NextResponse.json(
          { error: "Missing DEEPSEEK_API_KEY (or OPENAI_API_KEY fallback)." },
          { status: 500 }
        );
      }

      const deepseekRes = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${deepseekKey}`
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.7
        })
      });

      if (!deepseekRes.ok) {
        const detail = await deepseekRes.text();
        return NextResponse.json({ error: `DeepSeek request failed: ${detail}` }, { status: 500 });
      }

      const deepseekData = (await deepseekRes.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const answer = deepseekData.choices?.[0]?.message?.content?.trim();
      return NextResponse.json({ answer: answer || "未获得有效回答。" });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "Missing OPENAI_API_KEY" }, { status: 500 });
    }

    const openaiRes = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model,
        input: [
          { role: "system", content: [{ type: "input_text", text: SYSTEM_PROMPT }] },
          { role: "user", content: [{ type: "input_text", text: userPrompt }] }
        ]
      })
    });

    if (!openaiRes.ok) {
      const detail = await openaiRes.text();
      return NextResponse.json({ error: `OpenAI request failed: ${detail}` }, { status: 500 });
    }

    const openaiData = (await openaiRes.json()) as {
      output_text?: string;
    };

    return NextResponse.json({ answer: openaiData.output_text || "未获得有效回答。" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
