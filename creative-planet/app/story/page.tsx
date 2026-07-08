"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Home } from "lucide-react";
import Button from "@/components/ui/Button";
import { stories } from "@/lib/mock-data";

const story = stories[0];

export default function StoryPage() {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const total = story.pages.length;

  const go = (delta: number) => {
    const next = page + delta;
    if (next < 0 || next >= total) return;
    setDir(delta);
    setPage(next);
  };

  const current = story.pages[page];

  return (
    <main className="flex min-h-screen flex-col pb-8">
      <div className="flex items-center justify-between px-5 pt-6">
        <button
          onClick={() => router.push("/character")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-softer text-primary"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-sm font-bold">{story.title}</h1>
        <span className="text-xs text-[#6B7280]">
          {page + 1}/{total}
        </span>
      </div>

      <div className="relative mt-6 flex flex-1 items-center justify-center px-6">
        <button
          onClick={() => go(-1)}
          disabled={page === 0}
          aria-label="上一页"
          className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-softer text-primary disabled:opacity-30"
        >
          <ChevronLeft size={20} />
        </button>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={page}
            custom={dir}
            initial={{ opacity: 0, x: dir > 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir > 0 ? -60 : 60 }}
            transition={{ duration: 0.35 }}
            className="w-full max-w-sm overflow-hidden rounded-xl3 border border-border bg-white shadow-soft"
          >
            <div
              className="flex h-56 items-center justify-center text-8xl"
              style={{ background: `${story.color}1A` }}
            >
              {current.image}
            </div>
            <div className="p-6">
              <p className="text-[15px] leading-8 text-[#1B1B2F]">{current.text}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={() => go(1)}
          disabled={page === total - 1}
          aria-label="下一页"
          className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-softer text-primary disabled:opacity-30"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* 页码指示 */}
      <div className="flex justify-center gap-1.5 py-2">
        {story.pages.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-full transition-all ${
              i === page ? "w-5 bg-primary" : "w-1.5 bg-border"
            }`}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 px-5">
        <Button variant="outline" onClick={() => router.push("/coach")}>
          <Sparkles size={16} />
          继续创造
        </Button>
        <Button variant="primary" onClick={() => router.push("/universe")}>
          <Home size={16} />
          返回创造宇宙
        </Button>
      </div>
    </main>
  );
}
