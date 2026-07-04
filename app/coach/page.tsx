"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { coachReply, SUGGESTED_PROMPTS, type CoachMessage } from "@/lib/ai";
import { ageInMonths, formatAge } from "@/lib/data";
import { Icon } from "@/components/Icon";

let uid = 0;
const nid = () => `m${++uid}`;

function Formatted({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="mb-1 last:mb-0">
            {parts.map((p, j) =>
              p.startsWith("**") && p.endsWith("**") ? (
                <strong key={j} className="font-bold text-ink">{p.slice(2, -2)}</strong>
              ) : (
                <span key={j}>{p}</span>
              )
            )}
          </p>
        );
      })}
    </>
  );
}

export default function Coach() {
  const { child } = useApp();
  const age = formatAge(ageInMonths(child.birthday));
  const [msgs, setMsgs] = useState<CoachMessage[]>([
    { id: nid(), role: "coach", text: `Hi! I'm your KidMap coach 💛 Ask me anything about ${child.name}. I know she's ${age} and I'll tailor every answer to her.` },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  async function send(text: string) {
    if (!text.trim() || busy) return;
    setMsgs((m) => [...m, { id: nid(), role: "user", text }]);
    setInput("");
    setBusy(true);
    const reply = await coachReply(child, text, msgs);
    await new Promise((r) => setTimeout(r, 350));
    setMsgs((m) => [...m, { id: nid(), role: "coach", text: reply }]);
    setBusy(false);
  }

  return (
    <div>
      <header className="reveal-up flex items-center gap-3 py-2">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/15 text-primary">
          <Icon name="MessageSquareHeart" className="h-5 w-5" />
        </span>
        <div>
          <h1 className="h-title text-lg text-ink">KidMap Coach</h1>
          <p className="text-xs text-muted">Personalized for {child.name} · {age}</p>
        </div>
      </header>

      <div className="space-y-3 pb-44 pt-2">
        {msgs.map((m) => (
          <div key={m.id} className={clsx("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={clsx(
                "max-w-[86%] rounded-3xl px-4 py-3 text-sm leading-relaxed reveal-up",
                m.role === "user" ? "bg-primary text-white rounded-br-lg" : "card text-ink/90 rounded-bl-lg"
              )}
            >
              <Formatted text={m.text} />
            </div>
          </div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <div className="card flex gap-1 rounded-3xl rounded-bl-lg px-4 py-4">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* input dock */}
      <div className="fixed inset-x-0 bottom-[84px] z-30">
        <div className="mx-auto max-w-app px-4">
          {msgs.length <= 1 && (
            <div className="no-scrollbar mb-2 flex gap-2 overflow-x-auto pb-1">
              {SUGGESTED_PROMPTS.map((p) => (
                <button key={p} onClick={() => send(p)} className="chip shrink-0 border border-line bg-card text-ink/80">
                  {p}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-center gap-2 rounded-full border border-line bg-card p-1.5 shadow-card"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${child.name}…`}
              className="flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-white disabled:opacity-40">
              <Icon name="ArrowRight" className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
