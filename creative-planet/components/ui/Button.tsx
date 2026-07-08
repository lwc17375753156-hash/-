"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "md" | "lg";
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:active:scale-100",
        size === "lg" ? "px-8 py-4 text-base" : "px-5 py-2.5 text-sm",
        variant === "primary" &&
          "bg-primary text-white shadow-soft hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-glow",
        variant === "secondary" &&
          "bg-secondary text-white shadow-softer hover:-translate-y-0.5 hover:brightness-105",
        variant === "outline" &&
          "border-2 border-primary/20 bg-white text-primary hover:border-primary/40 hover:bg-primary/5",
        variant === "ghost" && "text-primary hover:bg-primary/5",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
