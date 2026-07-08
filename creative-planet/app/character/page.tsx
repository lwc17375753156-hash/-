"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, RefreshCcw, PlusCircle } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { characters } from "@/lib/mock-data";

const character = characters[0];

const traits: { label: string; value: string }[] = [
  { label: "能力", value: character.ability },
  { label: "性格", value: character.personality },
  { label: "梦想", value: character.dream },
  { label: "喜欢什么", value: character.likes },
  { label: "害怕什么", value: character.fears },
];

export default function CharacterPage() {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-h-screen pb-12">
      <div className="px-5 pt-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl"
        >
          🎉
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-1 text-xl font-black"
        >
          恭喜！你创造出了一个新伙伴！
        </motion.h1>
      </div>

      {/* 角色图片 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.2 }}
        className="mt-6 flex justify-center"
      >
        <div
          className="flex h-40 w-40 items-center justify-center rounded-full shadow-glow"
          style={{
            background: `radial-gradient(circle at 32% 28%, ${character.color}CC, ${character.color})`,
          }}
        >
          <span className="text-7xl">{character.emoji}</span>
        </div>
      </motion.div>

      <div className="px-5">
        <h2 className="mt-5 text-center text-lg font-black">{character.name}</h2>

        <div className="mt-5 space-y-3">
          {traits.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <Card className="flex items-center justify-between px-4 py-3">
                <span className="text-xs font-bold text-primary">{t.label}</span>
                <span className="text-sm text-[#1B1B2F]">{t.value}</span>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Button variant="primary" size="lg" onClick={() => router.push("/story")}>
            <BookOpen size={18} />
            查看故事
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => router.push("/coach")}>
              <RefreshCcw size={16} />
              继续完善
            </Button>
            <Button
              variant={saved ? "secondary" : "outline"}
              onClick={() => setSaved(true)}
            >
              <PlusCircle size={16} />
              {saved ? "已加入" : "加入宇宙"}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
