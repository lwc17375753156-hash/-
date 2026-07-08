"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import PlanetHero from "@/components/PlanetHero";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { characters, stories, worlds, monthlyChallenge } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <main className="min-h-screen pb-10">
      {/* 顶部 */}
      <div className="flex items-center justify-between px-5 pt-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌎</span>
          <span className="text-lg font-black tracking-tight">创造星球</span>
        </div>
        <Link
          href="/profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-softer text-primary"
        >
          <User size={18} />
        </Link>
      </div>
      <p className="px-5 pt-1 text-sm text-[#6B7280]">让每个想法成长为一个世界</p>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-4"
      >
        <PlanetHero size="lg" />
      </motion.div>

      {/* 开始创造按钮 */}
      <div className="mt-6 flex justify-center px-5">
        <Link href="/create" className="w-full max-w-xs">
          <Button variant="primary" size="lg" className="w-full">
            <Sparkles size={20} />
            开始创造
          </Button>
        </Link>
      </div>

      {/* 我的创造宇宙 */}
      <section className="mt-9 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold">我的创造宇宙</h2>
          <Link href="/universe" className="text-xs font-medium text-primary">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <StatCard emoji="👾" label="角色" value={characters.length} />
          <StatCard emoji="📖" label="故事" value={stories.length} />
          <StatCard emoji="🌎" label="世界" value={worlds.length} />
        </div>
      </section>

      {/* 本月创造挑战 */}
      <section className="mt-8 px-5">
        <h2 className="mb-3 text-base font-bold">本月创造挑战</h2>
        <Card className="flex items-center gap-4 p-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/20 text-3xl">
            {monthlyChallenge.emoji}
          </div>
          <div className="flex-1">
            <p className="font-bold">{monthlyChallenge.title}</p>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              {monthlyChallenge.description}
            </p>
          </div>
        </Card>
        <Link href="/create">
          <Button variant="outline" className="mt-3 w-full">
            参与挑战
          </Button>
        </Link>
      </section>
    </main>
  );
}

function StatCard({
  emoji,
  label,
  value,
}: {
  emoji: string;
  label: string;
  value: number;
}) {
  return (
    <Card className="flex flex-col items-center gap-1 py-4">
      <span className="text-2xl">{emoji}</span>
      <span className="text-lg font-black text-[#1B1B2F]">{value}</span>
      <span className="text-xs text-[#6B7280]">{label}</span>
    </Card>
  );
}
