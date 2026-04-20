import { useState } from "react";
import type { LocationPoint, RouteEvent } from "@/lib/types";

type Props = {
  event: RouteEvent;
  location: LocationPoint;
  quickQuestions: string[];
};

type AskResponse = {
  answer: string;
};

export function EventPanel({ event, location, quickQuestions }: Props) {
  const [question, setQuestion] = useState<string>(quickQuestions[0]);
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const ask = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) {
      setError("请输入问题后再发送。");
      return;
    }
    setQuestion(trimmed);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          character: "袁绍",
          location: location.name,
          year: event.year,
          summary: event.summary,
          question: trimmed
        })
      });

      if (!res.ok) {
        const failed = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(failed?.error || "问答接口返回失败");
      }
      const data = (await res.json()) as AskResponse;
      setAnswer(data.answer || "未获得回答。");
    } catch (err) {
      setError(err instanceof Error ? err.message : "请求失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="panel event-panel">
      <h2>{location.name}</h2>
      <p className="time">时间：{event.year}</p>

      <section>
        <h3>主要经历</h3>
        <p>{event.summary}</p>
      </section>

      <section>
        <h3>为什么重要</h3>
        <p>{event.importance}</p>
      </section>

      <section>
        <h3>相关人物</h3>
        <p>{event.relatedPeople.join("、")}</p>
      </section>

      <section>
        <h3>AI 提问</h3>
        <div className="ask-box">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="请输入你想追问的问题"
            rows={3}
          />
          <button type="button" onClick={() => ask(question)} disabled={loading}>
            {loading ? "生成中..." : "发送问题"}
          </button>
        </div>
        <div className="question-grid">
          {quickQuestions.map((item) => (
            <button key={item} type="button" onClick={() => ask(item)} className={question === item ? "active" : ""}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3>讲解输出</h3>
        {loading && <p>正在生成回答...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && !answer && <p>点击上方问题按钮，获取延伸讲解。</p>}
        {answer && <p className="answer">{answer}</p>}
      </section>
    </aside>
  );
}
