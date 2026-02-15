import { useRef, useState, useCallback, useEffect } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { ActionCard } from "./action-card";

type DirectivesCardItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  buttonIcon?: React.ReactNode;
  onButtonClick?: () => void;
};

type DirectivesCardProps = React.ComponentProps<"div"> & {
  icon: React.ReactNode;
  count: number;
  title: string;
  subtitle: string;
  items: DirectivesCardItem[];
  showMoreLabel: string;
  onShowMore?: () => void;
};

function DirectivesCard({
  className,
  icon,
  count,
  title,
  subtitle,
  items,
  showMoreLabel,
  onShowMore,
  ...props
}: DirectivesCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const displayW = 180;
    const displayH = 150;
    canvas.width = displayW * dpr;
    canvas.height = displayH * dpr;
    canvas.style.width = `${displayW}px`;
    canvas.style.height = `${displayH}px`;
    ctx.scale(dpr, dpr);

    const w = displayW;
    const h = displayH;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#EDEFF1";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.bezierCurveTo(w * 0.85, h * 0.1, w * 0.7, h * 0.55, w * 0.35, h * 0.7);
    ctx.bezierCurveTo(w * 0.15, h * 0.8, 0, h * 0.95, 0, h);
    ctx.closePath();
    ctx.fill();
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const child = container.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }, []);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || items.length <= 1) return;
    const itemWidth = container.clientWidth;
    if (itemWidth === 0) return;
    const scrollPos = Math.abs(container.scrollLeft);
    const newIndex = Math.round(scrollPos / itemWidth);
    setActiveIndex(Math.min(Math.max(newIndex, 0), items.length - 1));
  }, [items.length]);

  return (
    <div
      dir="rtl"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Wave corner decoration */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute top-0 left-0"
        aria-hidden="true"
      />

      {/* Header */}
        <div className="flex items-center gap-3 px-6 pt-8 pb-2">
          {icon}
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
          <span className="text-4xl font-black text-foreground">{count}</span>
        </div>
        <p className="px-6 pb-6 text-sm text-muted-foreground">{subtitle}</p>

        {/* Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {items.map((item, index) => (
            <div key={index} className="w-full shrink-0 snap-start px-6">
              <ActionCard {...item} />
            </div>
          ))}
        </div>

        {/* Dots */}
        {items.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4 pb-2">
            {items.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  "size-2.5 cursor-pointer rounded-full transition-colors",
                  index === activeIndex
                    ? "bg-foreground"
                    : "bg-muted-foreground/30",
                )}
              />
            ))}
          </div>
        )}

        {/* Show More */}
        {onShowMore && (
          <button
            onClick={onShowMore}
            className="flex w-full cursor-pointer flex-col items-center gap-1 pt-2 pb-6 text-sm font-medium text-foreground transition-colors hover:text-foreground/70"
          >
            {showMoreLabel}
            <ChevronDown className="size-5" />
          </button>
        )}
    </div>
  );
}

export { DirectivesCard };
export type { DirectivesCardProps, DirectivesCardItem };
