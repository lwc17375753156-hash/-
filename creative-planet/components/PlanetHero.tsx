"use client";

import { Bot, Rocket, Sprout } from "lucide-react";

/**
 * 签名视觉元素：漂浮星球
 * 星球周围环绕孩子创造出的角色（机器人、龙、火箭、植物）
 * 复用于首页 Hero，也是整个产品的视觉记忆点。
 */
export default function PlanetHero({ size = "lg" }: { size?: "lg" | "sm" }) {
  const isSmall = size === "sm";
  const dim = isSmall ? 160 : 260;

  return (
    <div
      className="relative mx-auto flex items-center justify-center"
      style={{ width: dim + 90, height: dim + 90 }}
    >
      {/* 轨道环 */}
      <div
        className="absolute rounded-full border border-primary/15"
        style={{ width: dim + 80, height: dim + 80 }}
      />
      <div
        className="absolute rounded-full border border-secondary/15"
        style={{ width: dim + 40, height: dim + 40 }}
      />

      {/* 星球本体 */}
      <div
        className="relative z-10 animate-float rounded-full shadow-glow"
        style={{
          width: dim,
          height: dim,
          background:
            "radial-gradient(circle at 32% 28%, #9C94FF 0%, #6C63FF 55%, #564FCC 100%)",
        }}
      >
        <div
          className="absolute rounded-full opacity-40"
          style={{
            inset: "18%",
            background:
              "radial-gradient(circle at 60% 70%, rgba(255,255,255,0.5), transparent 60%)",
          }}
        />
        {/* 星球环 */}
        <div
          className="absolute rounded-full border-[6px] border-accent/70"
          style={{
            width: dim * 1.25,
            height: dim * 0.32,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) rotate(-10deg)",
          }}
        />
      </div>

      {/* 环绕的小创造物 */}
      <OrbitBadge angle={20} radius={dim / 2 + 34} color="#6C63FF" duration="18s">
        <Bot size={18} className="text-primary" />
      </OrbitBadge>
      <OrbitBadge angle={160} radius={dim / 2 + 34} color="#FF9F6B" duration="24s" reverse>
        <DragonIcon />
      </OrbitBadge>
      <OrbitBadge angle={250} radius={dim / 2 + 20} color="#4DABF7" duration="20s">
        <Rocket size={16} className="text-secondary" />
      </OrbitBadge>
      <OrbitBadge angle={320} radius={dim / 2 + 20} color="#51CF66" duration="22s" reverse>
        <Sprout size={16} className="text-success" />
      </OrbitBadge>

      {/* 点缀星星 */}
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 animate-twinkle rounded-full bg-primary/60"
          style={{
            top: `${10 + i * 14}%`,
            left: `${(i % 2 === 0 ? 4 : 90) + (i % 3)}%`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}

function OrbitBadge({
  angle,
  radius,
  color,
  duration,
  reverse,
  children,
}: {
  angle: number;
  radius: number;
  color: string;
  duration: string;
  reverse?: boolean;
  children: React.ReactNode;
}) {
  const seconds = parseFloat(duration);
  const delay = -(angle / 360) * seconds;

  return (
    <div
      className="absolute left-1/2 top-1/2 z-20 h-0 w-0"
      style={{
        animation: `spin ${duration} linear infinite ${reverse ? "reverse" : ""}`,
        animationDelay: `${delay}s`,
      }}
    >
      <div
        className="absolute flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-softer"
        style={{
          left: radius,
          top: 0,
          transform: "translate(-50%, -50%)",
          border: `1.5px solid ${color}33`,
          animation: `spin ${duration} linear infinite ${reverse ? "" : "reverse"}`,
          animationDelay: `${delay}s`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function DragonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 14c2-4 5-6 8-6 1 0 1.5-1 3-1s2 1 3 1c2 0 4 1.5 4 3.5 0 1-1 2-2 2-.5 2-2 3.5-4 3.5-1.5 3-4 4-6 4 1-1.5 1.5-3 1-4-2 .5-4-.5-5-2 1 0 2-.5 2.5-1.5-2 0-3.5-1-4.5-2.5Z"
        stroke="#FF9F6B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16.5" cy="9.5" r="0.8" fill="#FF9F6B" />
    </svg>
  );
}
