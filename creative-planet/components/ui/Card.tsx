import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export default function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl3 border border-border bg-card shadow-softer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
