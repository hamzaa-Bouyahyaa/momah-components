import { ArrowUpRight, Wrench } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type QualityChartProps = React.ComponentProps<"div"> & {
  title: string;
  score: number;
  qualityLabel: string;
  reasons?: string[];
  reasonsTitle?: string;
  reasonsDir?: "ltr" | "rtl";
  onArrowClick?: () => void;
};

// --- SVG geometry ---

const CX = 120;
const CY = 120;
const OUTER_R = 105;
const INNER_R = 50;
const NUM_TICKS = 18;
const START_ANGLE = 270;
const TOTAL_SPAN = 180;
const TICK_WIDTH = 3;
const VIEWBOX = "0 5 240 155";

const ARC_COLOR = "#044D4E";
const TICK_ZONES: [number, string, number][] = [
  [0.39, "#198485", 1],
  [0.78, "#92DCDD", 0.9],
  [1, "#CDF3F4", 0.9],
];

function polarToCartesian(cx: number, cy: number, r: number, degrees: number) {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number,
) {
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

function getTickStyle(index: number) {
  const fraction = index / (NUM_TICKS - 1);
  for (const [threshold, color, opacity] of TICK_ZONES) {
    if (fraction < threshold) return { color, opacity };
  }
  return { color: TICK_ZONES[2][1], opacity: TICK_ZONES[2][2] };
}

// --- AI Sparkle Icon ---

const SPARKLE_GRADIENT_ID = "quality-chart-sparkle";

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={SPARKLE_GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#048F86" />
          <stop offset="1" stopColor="#6DCDCD" />
        </linearGradient>
      </defs>
      <path
        d="M8.93 5.44L9.73 7.67C10.62 10.14 12.57 12.09 15.05 12.98L17.28 13.79C17.48 13.86 17.48 14.14 17.28 14.22L15.05 15.02C12.57 15.91 10.62 17.86 9.73 20.33L8.93 22.56C8.86 22.77 8.57 22.77 8.5 22.56L7.7 20.33C6.8 17.86 4.86 15.91 2.38 15.02L0.15 14.22C-0.05 14.14 -0.05 13.86 0.15 13.79L2.38 12.98C4.86 12.09 6.8 10.14 7.7 7.67L8.5 5.44C8.57 5.23 8.86 5.23 8.93 5.44Z"
        fill={`url(#${SPARKLE_GRADIENT_ID})`}
      />
      <path
        d="M18.97 0.08L19.37 1.21C19.83 2.46 20.81 3.45 22.07 3.9L23.2 4.31C23.3 4.34 23.3 4.49 23.2 4.52L22.07 4.93C20.81 5.38 19.83 6.37 19.37 7.62L18.97 8.75C18.93 8.85 18.79 8.85 18.75 8.75L18.34 7.62C17.89 6.37 16.9 5.38 15.65 4.93L14.52 4.52C14.42 4.49 14.42 4.34 14.52 4.31L15.65 3.9C16.9 3.45 17.89 2.46 18.34 1.21L18.75 0.08C18.79-0.03 18.93-0.03 18.97 0.08Z"
        fill={`url(#${SPARKLE_GRADIENT_ID})`}
      />
      <path
        d="M18.97 19.25L19.37 20.38C19.83 21.63 20.81 22.62 22.07 23.07L23.2 23.48C23.3 23.52 23.3 23.66 23.2 23.7L22.07 24.1C20.81 24.56 19.83 25.54 19.37 26.8L18.97 27.92C18.93 28.03 18.79 28.03 18.75 27.92L18.34 26.8C17.89 25.54 16.9 24.56 15.65 24.1L14.52 23.7C14.42 23.66 14.42 23.52 14.52 23.48L15.65 23.07C16.9 22.62 17.89 21.63 18.34 20.38L18.75 19.25C18.79 19.15 18.93 19.15 18.97 19.25Z"
        fill={`url(#${SPARKLE_GRADIENT_ID})`}
      />
    </svg>
  );
}

// --- Component ---

function QualityChart({
  className,
  title,
  score,
  qualityLabel,
  reasons,
  reasonsTitle = "Reasons",
  reasonsDir,
  onArrowClick,
  ...props
}: QualityChartProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const activeEnd = START_ANGLE + (clamped / 100) * TOTAL_SPAN;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4">
        {onArrowClick ? (
          <Button variant="outline" size="icon-sm" onClick={onArrowClick}>
            <ArrowUpRight className="size-4" />
          </Button>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-2">
          <span className="text-base">{title}</span>
          <span className="flex size-[39px] items-center justify-center rounded-full border border-[#F2F2F2]">
            <Wrench className="size-[18px] text-[#4C4C4C]" />
          </span>
        </div>
      </div>

      {/* Gauge */}
      <div className="relative mx-auto w-full max-w-[300px] px-4 pb-2">
        <svg viewBox={VIEWBOX} className="w-full overflow-visible">
          {/* Tick marks */}
          {Array.from({ length: NUM_TICKS }, (_, i) => {
            const angle = START_ANGLE + ((i + 0.5) / NUM_TICKS) * TOTAL_SPAN;
            if (angle < activeEnd) return null;
            const outer = polarToCartesian(CX, CY, OUTER_R, angle);
            const inner = polarToCartesian(CX, CY, INNER_R, angle);
            const style = getTickStyle(i);

            return (
              <line
                key={i}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={style.color}
                strokeWidth={TICK_WIDTH}
                strokeLinecap="round"
                opacity={style.opacity}
              />
            );
          })}

          {/* Active arc */}
          {clamped > 0 && (
            <path
              d={describeArc(CX, CY, OUTER_R, INNER_R, START_ANGLE, activeEnd)}
              fill={ARC_COLOR}
            />
          )}

          {/* Quality label */}
          <text
            x={CX}
            y={CY + 25}
            textAnchor="middle"
            className="fill-foreground text-[19px]"
          >
            {qualityLabel}
          </text>
        </svg>
      </div>

      {/* Reasons */}
      {reasons && reasons.length > 0 && (
        <div className="flex flex-col gap-4 px-4 pb-4" dir={reasonsDir}>
          <div className="flex items-center gap-2">
            <SparkleIcon className="size-6" />
            <span className="text-base font-bold">{reasonsTitle}</span>
          </div>
          <div className="rounded-xl border border-[#D0D5DD] bg-[#FCFCFD] p-4">
            <ol className="list-decimal space-y-1 ps-5 text-xs leading-[22px] text-[#475467]">
              {reasons.map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

export { QualityChart };
export type { QualityChartProps };
