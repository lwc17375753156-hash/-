"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Camera, Lightbulb } from "lucide-react";
import BackHeader from "@/components/ui/BackHeader";
import Card from "@/components/ui/Card";
import { inspirationCards } from "@/lib/mock-data";

export default function CreatePage() {
  const router = useRouter();

  const goToCoach = (seed?: string) => {
    const query = seed ? `?seed=${encodeURIComponent(seed)}` : "";
    router.push(`/coach${query}`);
  };

  return (
    <main className="min-h-screen pb-10">
      <BackHeader title="开始创造" />

      <div className="px-5 pt-6">
        <h1 className="text-xl font-black">今天想怎么开始？</h1>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <BigCard
            icon={<Camera size={26} className="text-primary" />}
            title="上传我的作品"
            desc="把你的画交给AI。"
            bg="bg-primary/8"
            onClick={() => goToCoach("upload")}
          />
          <BigCard
            icon={<Lightbulb size={26} className="text-accent-dark" />}
            title="我有一个想法"
            desc="告诉AI你的灵感。"
            bg="bg-accent/15"
            onClick={() => goToCoach("idea")}
          />
        </div>

        <h2 className="mb-3 mt-9 text-base font-bold">灵感推荐</h2>
        <div className="grid grid-cols-2 gap-3">
          {inspirationCards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                onClick={() => goToCoach(card.title)}
                className="flex cursor-pointer flex-col items-center gap-2 p-4 text-center transition hover:-translate-y-1 hover:shadow-soft active:scale-95"
              >
                <span className="text-3xl">{card.emoji}</span>
                <span className="text-sm font-semibold">{card.title}</span>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

function BigCard({
  icon,
  title,
  desc,
  bg,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bg: string;
  onClick: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className="flex cursor-pointer flex-col items-start gap-3 p-6 transition hover:-translate-y-1 hover:shadow-soft active:scale-95"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${bg}`}>
        {icon}
      </div>
      <div>
        <p className="font-bold">{title}</p>
        <p className="mt-0.5 text-xs text-[#6B7280]">{desc}</p>
      </div>
    </Card>
  );
}
