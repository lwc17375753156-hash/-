"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import CoachAvatar from "@/components/CoachAvatar";
import CreativeProgress from "@/components/CreativeProgress";
import Button from "@/components/ui/Button";
import { coachStages, coachQuestions } from "@/lib/mock-data";

type Msg = {
  id: number;
  role: "ai" | "user";
  text: string;
};

const ACKS = [
  "哇，这个想法真棒！",
  "太有意思了！",
  "原来是这样，我懂了！",
  "这个细节很打动我。",
  "真是充满想象力！",
];

function CoachPageInner() {
  const router = useRouter();
  const params = useSearchParams();
  const seed = params.get("seed");

  const [messages, setMessages] = useState<Msg[]>([]);
  const [stageIndex, setStageIndex] = useState(0);
  const [input, setInput] = useState("");
  const [finished, setFinished] = useState(false);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const nextId = () => ++idRef.current;

  useEffect(() => {
    const intro = seed
      ? `你好！我看到你想${seed === "upload" ? "上传作品" : seed === "idea" ? "分享一个想法" : `创造关于「${seed}」的故事`}，今天我们一起创造一个新世界吧！`
      : "你好！今天我们一起创造一个新世界吧！";
    pushAi(intro, () => pushAi(coachQuestions[coachStages[0]]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  function pushAi(text: string, after?: () => void) {
    setTyping(true);
    const delay = 500 + Math.min(text.length * 25, 900);
    setTimeout(() => {
      setMessages((m) => [...m, { id: nextId(), role: "ai", text }]);
      setTyping(false);
      after?.();
    }, delay);
  }

  function handleSend() {
    const text = input.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextId(), role: "user", text }]);
    setInput("");

    const currentStage = stageIndex;
    const isLast = currentStage === coachStages.length - 1;
    const ack = ACKS[currentStage % ACKS.length];

    if (isLast) {
      pushAi(ack, () => {
        pushAi("你已经创造出了一个完整的故事种子！让我们来看看它变成的样子吧 ✨", () => {
          setFinished(true);
        });
      });
    } else {
      pushAi(ack, () => {
        const next = currentStage + 1;
        setStageIndex(next);
        pushAi(coachQuestions[coachStages[next]]);
      });
    }
  }

  return (
    <main className="flex h-screen flex-col">
      <div className="sticky top-0 z-30 border-b border-border/70 bg-bg/90 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 pt-4">
          <CoachAvatar size={34} />
          <div>
            <p className="text-sm font-bold">创造教练</p>
            <p className="text-[11px] text-[#6B7280]">宇宙探索精灵 · 在线</p>
          </div>
        </div>
        <CreativeProgress currentIndex={finished ? coachStages.length : stageIndex} />
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "ai" && <CoachAvatar size={30} />}
              <div
                className={`mx-2 max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-tr-sm bg-primary text-white shadow-softer"
                    : "rounded-tl-sm bg-white text-[#1B1B2F] shadow-softer"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <CoachAvatar size={30} />
            <div className="mx-2 flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-softer">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/50"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center pt-4"
          >
            <Button variant="primary" size="lg" onClick={() => router.push("/character")}>
              <Sparkles size={18} />
              生成我的角色
            </Button>
          </motion.div>
        )}
      </div>

      {!finished && (
        <div className="border-t border-border/70 bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="告诉我你的想法……"
              className="flex-1 rounded-2xl border border-border bg-bg px-4 py-3 text-sm outline-none focus:border-primary/40"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || typing}
              aria-label="发送"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-softer transition active:scale-90 disabled:opacity-30"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function CoachPage() {
  return (
    <Suspense fallback={null}>
      <CoachPageInner />
    </Suspense>
  );
}
