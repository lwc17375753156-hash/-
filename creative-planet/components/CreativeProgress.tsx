"use client";

import { coachStages, type CoachStage } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export default function CreativeProgress({
  currentIndex,
}: {
  currentIndex: number;
}) {
  return (
    <div className="no-scrollbar flex items-center gap-1 overflow-x-auto px-4 py-3">
      {coachStages.map((stage, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <div key={stage} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all duration-300",
                  done && "border-success bg-success text-white",
                  active &&
                    "border-primary bg-primary text-white shadow-glow scale-110",
                  !done && !active && "border-border bg-white text-[#B8BCC8]"
                )}
              >
                {done ? <Check size={13} /> : i + 1}
              </div>
              <span
                className={cn(
                  "whitespace-nowrap text-[11px] font-medium",
                  active ? "text-primary" : done ? "text-success" : "text-[#B8BCC8]"
                )}
              >
                {stage}
              </span>
            </div>
            {i < coachStages.length - 1 && (
              <div
                className={cn(
                  "mx-1 h-[2px] w-4 rounded-full transition-colors duration-300 sm:w-6",
                  done ? "bg-success" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function stageLabel(_stage: CoachStage) {
  return _stage;
}
