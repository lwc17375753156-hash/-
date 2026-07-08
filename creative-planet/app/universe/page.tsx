"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import BackHeader from "@/components/ui/BackHeader";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { characters, stories, worlds } from "@/lib/mock-data";

const tabs = ["角色", "故事", "世界"] as const;
type Tab = (typeof tabs)[number];

export default function UniversePage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("角色");

  return (
    <main className="min-h-screen pb-12">
      <BackHeader title="🌎 我的创造宇宙" />

      {/* Tabs */}
      <div className="mx-5 mt-5 flex gap-2 rounded-2xl bg-white p-1.5 shadow-softer">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 rounded-xl py-2 text-sm font-bold transition-all",
              tab === t ? "bg-primary text-white shadow-soft" : "text-[#6B7280]"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="px-5 pt-5">
        {tab === "角色" && (
          <div className="grid grid-cols-2 gap-3">
            {characters.map((c, i) => (
              <GridCard key={c.id} delay={i * 0.05} onClick={() => router.push("/character")}>
                <div
                  className="mb-2 flex h-16 w-16 items-center justify-center rounded-full text-3xl"
                  style={{ background: `${c.color}22` }}
                >
                  {c.emoji}
                </div>
                <p className="text-sm font-bold">{c.name}</p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#6B7280]">{c.ability}</p>
              </GridCard>
            ))}
          </div>
        )}

        {tab === "故事" && (
          <div className="space-y-3">
            {stories.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Card
                  onClick={() => router.push("/story")}
                  className="flex cursor-pointer items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-soft active:scale-[0.98]"
                >
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl"
                    style={{ background: `${s.color}22` }}
                  >
                    {s.cover}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">{s.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#6B7280]">
                      共 {s.pages.length} 页 · 绘本模式
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-primary" />
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "世界" && (
          <div className="grid grid-cols-2 gap-3">
            {worlds.map((w, i) => (
              <GridCard key={w.id} delay={i * 0.05}>
                <div
                  className="mb-2 flex h-16 w-16 items-center justify-center rounded-full text-3xl"
                  style={{ background: `${w.color}22` }}
                >
                  {w.emoji}
                </div>
                <p className="text-sm font-bold">{w.name}</p>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-[#6B7280]">
                  {w.description}
                </p>
              </GridCard>
            ))}
          </div>
        )}
      </div>

      {/* AI 今日任务 */}
      <section className="mt-8 px-5">
        <h2 className="mb-3 text-base font-bold">AI 今日任务</h2>
        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
            🤖
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">书包侠今天遇到了一个新的问题。</p>
          </div>
        </Card>
        <button
          onClick={() => router.push("/coach")}
          className="mt-3 flex w-full items-center justify-center gap-1 text-sm font-bold text-primary"
        >
          继续创造 <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}

function GridCard({
  children,
  delay,
  onClick,
}: {
  children: React.ReactNode;
  delay: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card
        onClick={onClick}
        className={cn(
          "flex flex-col items-center p-4 text-center",
          onClick && "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-soft active:scale-[0.98]"
        )}
      >
        {children}
      </Card>
    </motion.div>
  );
}
