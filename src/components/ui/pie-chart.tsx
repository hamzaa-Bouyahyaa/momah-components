import { ArrowUpRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";
import {
  BarTemplateChart,
  type BarTemplateChartItem,
} from "./bar-template-chart";

type PieChartSegment = {
  label: string;
  value: number;
  percentage: number;
  color: string;
  hatched?: boolean;
  badgeColor?: string;
  badgeLabel?: string;
};

type PieChartProps = React.ComponentProps<"div"> & {
  title: string;
  total: number;
  totalLabel?: string;
  segments: PieChartSegment[];
  barChartItems?: BarTemplateChartItem[];
  onIconClick?: () => void;
  menuLabel?: string;
};

// --- SVG geometry helpers ---

const CENTER = 150;
const OUTER_R = 120;
const INNER_R = 80;
const GAP_DEGREES = 4;
const DOT_R = (OUTER_R + INNER_R) / 2; // center of the ring
const LINE_END_R = OUTER_R + 22;
const BADGE_R = OUTER_R + 50;
const VIEWBOX = "-20 -20 340 340";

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

  const sweep = endAngle - startAngle;
  const largeArc = sweep > 180 ? 1 : 0;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerEnd.x} ${innerEnd.y}`,
    "Z",
  ].join(" ");
}

// --- Hatched pattern ID ---

const HATCH_PATTERN_ID = "pie-hatch-pattern";

// --- Component ---

function PieChart({
  className,
  title,
  total,
  totalLabel,
  segments,
  barChartItems,
  onIconClick,
  menuLabel,
  ...props
}: PieChartProps) {
  const totalPercentage = segments.reduce((sum, s) => sum + s.percentage, 0);

  // Calculate angles for each segment
  const segmentAngles: {
    startAngle: number;
    endAngle: number;
    midAngle: number;
  }[] = [];

  let currentAngle = 0;
  const totalGap = GAP_DEGREES * segments.length;

  segments.forEach((segment) => {
    const segmentDegrees =
      (segment.percentage / totalPercentage) * (360 - totalGap);
    const startAngle = currentAngle + GAP_DEGREES / 2;
    const endAngle = startAngle + segmentDegrees;
    const midAngle = (startAngle + endAngle) / 2;

    segmentAngles.push({ startAngle, endAngle, midAngle });
    currentAngle = endAngle + GAP_DEGREES / 2;
  });

  const hasHeader = onIconClick || menuLabel;

  return (
    <div
      dir="rtl"
      className={cn(
        "overflow-hidden rounded-xl border bg-card text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Header */}
      {hasHeader ? (
        <div className="flex items-center justify-between px-6 pt-6">
          <h3 className="text-lg font-bold">{title}</h3>
          <div className="flex items-center gap-2" dir="ltr">
            {onIconClick && (
              <Button
                variant="outline"
                size="icon-sm"
                onClick={onIconClick}
              >
                <ArrowUpRight className="size-4" />
              </Button>
            )}
            {menuLabel && (
              <Button variant="outline" size="sm">
                <ChevronDown className="size-4" />
                {menuLabel}
              </Button>
            )}
          </div>
        </div>
      ) : title ? (
        <div className="px-6 pt-6 text-center">
          <h3 className="text-lg font-bold">{title}</h3>
        </div>
      ) : null}

      {/* Donut Chart */}
      <div className="relative mx-auto w-full max-w-[350px] px-6 pt-4 pb-8">
        <svg viewBox={VIEWBOX} className="w-full overflow-visible">
          <defs>
            <pattern
              id={HATCH_PATTERN_ID}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill="#d5eded" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="white"
                strokeWidth="4"
              />
            </pattern>
          </defs>

          {/* Donut segments */}
          {segments.map((segment, index) => {
            const { startAngle, endAngle } = segmentAngles[index];
            const d = describeArc(
              CENTER,
              CENTER,
              OUTER_R,
              INNER_R,
              startAngle,
              endAngle,
            );

            return (
              <path
                key={index}
                d={d}
                fill={
                  segment.hatched
                    ? `url(#${HATCH_PATTERN_ID})`
                    : segment.color
                }
              />
            );
          })}

          {/* Badge connectors: dot on segment edge + line + badge */}
          {segments.map((_, index) => {
            const { midAngle } = segmentAngles[index];
            const dotPos = polarToCartesian(CENTER, CENTER, DOT_R, midAngle);
            const lineEnd = polarToCartesian(CENTER, CENTER, LINE_END_R, midAngle);

            return (
              <g key={`connector-${index}`}>
                {/* Line from dot to badge */}
                <line
                  x1={dotPos.x}
                  y1={dotPos.y}
                  x2={lineEnd.x}
                  y2={lineEnd.y}
                  stroke="white"
                  strokeWidth={2}
                  filter="drop-shadow(0 1px 2px rgba(0,0,0,0.1))"
                />
                {/* Dot inside the segment */}
                <circle
                  cx={dotPos.x}
                  cy={dotPos.y}
                  r={5}
                  fill="white"
                />
              </g>
            );
          })}

          {/* Center text */}
          {totalLabel && (
            <text
              x={CENTER}
              y={CENTER - 12}
              textAnchor="middle"
              className="fill-muted-foreground text-[14px]"
            >
              {totalLabel}
            </text>
          )}
          <text
            x={CENTER}
            y={totalLabel ? CENTER + 18 : CENTER + 8}
            textAnchor="middle"
            className="fill-foreground text-[32px] font-bold"
          >
            {total.toLocaleString()}
          </text>

          {/* Percentage badges */}
          {segments.map((segment, index) => {
            const { midAngle } = segmentAngles[index];
            const badgePos = polarToCartesian(CENTER, CENTER, BADGE_R, midAngle);
            const badgeBg = segment.hatched ? "#8bbfc0" : (segment.badgeColor || segment.color);
            const displayLabel =
              segment.badgeLabel || `${segment.percentage}%`;
            const charWidth = 6;
            const padX = 12;
            const pillWidth = displayLabel.length * charWidth + padX * 2;
            const pillHeight = 24;

            return (
              <g key={`badge-${index}`}>
                <rect
                  x={badgePos.x - pillWidth / 2}
                  y={badgePos.y - pillHeight / 2}
                  width={pillWidth}
                  height={pillHeight}
                  rx={pillHeight / 2}
                  fill={badgeBg}
                />
                <text
                  x={badgePos.x}
                  y={badgePos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="white"
                  fontSize="11"
                  fontWeight="600"
                >
                  {displayLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 pb-4">
        {segments.map((segment, index) => (
          <div key={index} className="flex items-center gap-2">
            {segment.hatched ? (
              <svg width="16" height="16" viewBox="0 0 16 16">
                <defs>
                  <pattern
                    id={`legend-hatch-${index}`}
                    width="4"
                    height="4"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="4" height="4" fill="#d5eded" />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="4"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </pattern>
                </defs>
                <circle
                  cx="8"
                  cy="8"
                  r="7"
                  fill={`url(#legend-hatch-${index})`}
                />
              </svg>
            ) : (
              <span
                className="block size-4 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
            )}
            <span className="text-sm font-medium">{segment.label}</span>
          </div>
        ))}
      </div>

      {/* Optional BarTemplateChart */}
      {barChartItems && barChartItems.length > 0 && (
        <div className="border-t px-6 pt-4 pb-6">
          <BarTemplateChart items={barChartItems} />
        </div>
      )}
    </div>
  );
}

export { PieChart };
export type { PieChartProps, PieChartSegment };
