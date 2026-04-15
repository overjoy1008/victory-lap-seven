"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '../../lib/utils';

interface EmblaRailProps {
  children: React.ReactNode;
  className?: string;
  viewportClassName?: string;
  slideClassName?: string;
  overlayWidthClassName?: string;
  fullBleed?: boolean;
  fullBleedInsetClassName?: string;
}

export const EmblaRail = ({
  children,
  className,
  viewportClassName,
  slideClassName,
  overlayWidthClassName = "w-28 sm:w-32",
  fullBleed = false,
  fullBleedInsetClassName = "[--embla-inline-padding:1.5rem]",
}: EmblaRailProps) => {
  const [emblaRef] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps',
  });

  const pointerStartXRef = React.useRef<number | null>(null);
  const suppressClickUntilRef = React.useRef(0);

  const markDragStart = (clientX: number) => {
    pointerStartXRef.current = clientX;
  };

  const markDragMove = (clientX: number) => {
    if (pointerStartXRef.current === null) return;
    if (Math.abs(clientX - pointerStartXRef.current) > 6) {
      suppressClickUntilRef.current = Date.now() + 180;
    }
  };

  const resetPointer = () => {
    pointerStartXRef.current = null;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Date.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      className={cn(
        "relative group",
        fullBleed && "w-screen ml-[calc(50%-50vw)]"
      )}
    >
      <div
        ref={emblaRef}
        className={cn(
          "overflow-hidden",
          fullBleed && "embla-full-bleed-viewport",
          fullBleed && fullBleedInsetClassName,
          viewportClassName
        )}
        onMouseDown={(e) => markDragStart(e.clientX)}
        onMouseMove={(e) => markDragMove(e.clientX)}
        onMouseUp={resetPointer}
        onMouseLeave={resetPointer}
        onTouchStart={(e) => markDragStart(e.touches[0]?.clientX ?? 0)}
        onTouchMove={(e) => markDragMove(e.touches[0]?.clientX ?? 0)}
        onTouchEnd={resetPointer}
        onClickCapture={handleClickCapture}
        style={{ touchAction: 'pan-y' }}
      >
        <div
          className={cn(
            "flex",
            className
          )}
        >
          {React.Children.toArray(children).map((child, index) => (
            <div key={index} className={cn("min-w-0 shrink-0 grow-0", slideClassName)}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "absolute top-0 left-0 bottom-0 pointer-events-none z-10 bg-gradient-to-r from-vls-black via-vls-black/70 to-transparent",
          fullBleed ? "embla-full-bleed-overlay" : overlayWidthClassName,
          fullBleed && fullBleedInsetClassName
        )}
      />
      <div
        className={cn(
          "absolute top-0 right-0 bottom-0 pointer-events-none z-10 bg-gradient-to-l from-vls-black via-vls-black/70 to-transparent",
          fullBleed ? "embla-full-bleed-overlay" : overlayWidthClassName,
          fullBleed && fullBleedInsetClassName
        )}
      />
    </div>
  );
};
