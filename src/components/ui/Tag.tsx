import React from "react";
import { cn } from "@/lib/utils";
import { containsHangul } from "@/lib/containsHangul";

type TagSize = "sm" | "lg";
type TagTone = "solid" | "muted";

type BaseTagProps = {
  children: React.ReactNode;
  size?: TagSize;
  tone?: TagTone;
  active?: boolean;
  className?: string;
};

type ButtonTagProps = BaseTagProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
  };

type SpanTagProps = BaseTagProps &
  React.HTMLAttributes<HTMLSpanElement> & {
    as: "span";
  };

type TagProps = ButtonTagProps | SpanTagProps;

export function Tag({
  children,
  size = "lg",
  tone,
  active = false,
  className,
  as = "button",
  ...props
}: TagProps) {
  const label = typeof children === "string" ? children : undefined;
  const isHangul = containsHangul(label);
  const resolvedTone = tone ?? (as === "button" ? "muted" : "solid");
  const sharedClassName = cn(
    "inline-flex items-center justify-center whitespace-nowrap border transition-all duration-300",
    size === "lg"
      ? "min-h-8 px-4 py-1.5 text-xs sm:text-sm"
      : "min-h-5 px-2 py-0.5 text-[10px] sm:text-xs",
    size === "lg" ? "font-kr font-bold" : "font-kr font-medium",
    isHangul ? "tracking-tight" : "tracking-[0.08em]",
    !isHangul && "uppercase",
    active || resolvedTone === "solid"
      ? "border-vls-red bg-vls-red text-white"
      : "border-vls-white/10 bg-vls-white/5 text-vls-white/40 hover:border-vls-white/20 hover:bg-vls-white/10 hover:text-vls-white",
    className
  );

  if (as === "span") {
    const spanProps = props as React.HTMLAttributes<HTMLSpanElement>;
    return (
      <span className={sharedClassName} {...spanProps}>
        {children}
      </span>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={sharedClassName} {...buttonProps}>
      {children}
    </button>
  );
}
