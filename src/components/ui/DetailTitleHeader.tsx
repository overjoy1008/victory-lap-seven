import React from "react";

import { cn } from "@/lib/utils";

type DetailTitleHeaderProps = {
  title: React.ReactNode;
  titleClassName?: string;
  size?: "sm" | "lg";
  className?: string;
};

function getLineHeight(element: HTMLElement) {
  const computedStyle = window.getComputedStyle(element);
  const parsedLineHeight = Number.parseFloat(computedStyle.lineHeight);

  if (Number.isFinite(parsedLineHeight)) {
    return parsedLineHeight;
  }

  const parsedFontSize = Number.parseFloat(computedStyle.fontSize);
  return Number.isFinite(parsedFontSize) ? parsedFontSize * 1.2 : 0;
}

export function DetailTitleHeader({
  title,
  titleClassName,
  size = "sm",
  className,
}: DetailTitleHeaderProps) {
  const titleRef = React.useRef<HTMLHeadingElement | null>(null);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const [barOffset, setBarOffset] = React.useState(0);
  const sizeClassName = size === "lg" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl";

  React.useEffect(() => {
    const titleElement = titleRef.current;
    const barElement = barRef.current;

    if (!titleElement || !barElement) {
      return;
    }

    const updateBarOffset = () => {
      const lineHeight = getLineHeight(titleElement);
      const barHeight = barElement.getBoundingClientRect().height;
      setBarOffset(Math.max(0, (lineHeight - barHeight) / 2));
    };

    updateBarOffset();

    const resizeObserver = new ResizeObserver(updateBarOffset);
    resizeObserver.observe(titleElement);
    window.addEventListener("resize", updateBarOffset);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateBarOffset);
    };
  }, [title]);

  return (
    <div className={cn("detail-header", className)}>
      <div ref={barRef} className="detail-title-bar" style={{ marginTop: `${barOffset}px` }} />
      <h1 ref={titleRef} className={cn("heavy-header detail-title tracking-tighter", sizeClassName, titleClassName)}>
        {title}
      </h1>
    </div>
  );
}
