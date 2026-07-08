"use client";

import BackHeader from "@/components/ui/BackHeader";
import Card from "@/components/ui/Card";
import { ChevronRight, Info, Settings } from "lucide-react";
import { characters, stories } from "@/lib/mock-data";

export default function ProfilePage() {
  return (
    <main className="min-h-screen pb-12">
      <BackHeader title="个人中心" />

      <div className="flex flex-col items-center px-5 pt-8">
        <div
          className="flex h-24 w-24 items-center justify-center rounded-full text-5xl shadow-glow"
          style={{
            background: "radial-gradient(circle at 32% 28%, #9C94FF, #6C63FF)",
          }}
        >
          🧑‍🚀
        </div>
        <h1 className="mt-4 text-lg font-black">小小创造家</h1>
        <span className="mt-1 rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-[#8A6D00]">
          创造等级 Lv.3 · 星际探索者
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 px-5">
        <StatBlock label="创造次数" value={12} />
        <StatBlock label="角色数量" value={characters.length} />
        <StatBlock label="故事数量" value={stories.length} />
      </div>

      <div className="mt-8 space-y-3 px-5">
        <MenuRow icon={<Settings size={18} className="text-primary" />} label="设置" />
        <MenuRow icon={<Info size={18} className="text-primary" />} label="关于我们" />
      </div>
    </main>
  );
}

function StatBlock({ label, value }: { label: string; value: number }) {
  return (
    <Card className="flex flex-col items-center gap-1 py-4">
      <span className="text-lg font-black">{value}</span>
      <span className="text-xs text-[#6B7280]">{label}</span>
    </Card>
  );
}

function MenuRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Card className="flex cursor-pointer items-center justify-between px-4 py-4 transition hover:bg-primary/5 active:scale-[0.98]">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <ChevronRight size={16} className="text-[#B8BCC8]" />
    </Card>
  );
}
