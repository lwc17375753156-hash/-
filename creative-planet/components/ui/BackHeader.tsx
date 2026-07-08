"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackHeader({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border/70 bg-bg/80 px-4 py-4 backdrop-blur-md">
      <button
        onClick={() => router.back()}
        aria-label="返回"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow-softer transition hover:bg-primary/5 active:scale-90"
      >
        <ChevronLeft size={20} />
      </button>
      <h1 className="text-base font-bold text-[#1B1B2F]">{title}</h1>
      <div className="flex h-9 w-9 items-center justify-center">{right}</div>
    </div>
  );
}
