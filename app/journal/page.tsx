"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { useApp } from "@/lib/store";
import { Icon } from "@/components/Icon";

const EMOJIS = ["⭐", "🧱", "🎨", "🗣️", "💙", "🤗", "🏃", "📚", "🎵", "🧩"];

export default function Journal() {
  const { child, journal, addJournal } = useApp();
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState("⭐");

  function add() {
    if (!text.trim()) return;
    addJournal({
      id: "j" + Date.now(),
      date: new Date().toISOString().slice(0, 10),
      emoji,
      text: text.trim(),
      category: "language",
    });
    setText("");
  }

  return (
    <div className="space-y-4">
      <header className="reveal-up pt-1">
        <p className="eyebrow">Growth journal</p>
        <h1 className="h-title text-2xl text-ink">{child.name}&apos;s memories</h1>
        <p className="mt-1 text-sm text-muted">Little moments, saved into a beautiful timeline.</p>
      </header>

      <div className="card reveal-up p-4">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          {EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              className={clsx("grid h-9 w-9 shrink-0 place-items-center rounded-xl text-lg", emoji === e ? "bg-primary/15 ring-2 ring-primary/40" : "bg-card-2")}
            >
              {e}
            </button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder={`Today ${child.name}…`}
            className="flex-1 rounded-2xl bg-card-2 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted"
          />
          <button onClick={add} className="btn-primary px-5">Save</button>
        </div>
      </div>

      <div className="relative pl-6">
        <div className="absolute bottom-2 left-[9px] top-2 w-px bg-line" />
        <div className="space-y-3">
          {journal.map((j) => (
            <div key={j.id} className="relative reveal-up">
              <span className="absolute -left-6 top-4 h-[18px] w-[18px] rounded-full bg-primary ring-4 ring-bg" />
              <div className="card flex items-center gap-3 p-4">
                <span className="text-2xl">{j.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm text-ink">{j.text}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {new Date(j.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
