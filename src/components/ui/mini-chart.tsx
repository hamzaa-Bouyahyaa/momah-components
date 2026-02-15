import { ChevronDown } from "lucide-react";
import { Select } from "radix-ui";

import { cn } from "@/lib/utils";

type MiniChartBar = {
  value: number;
  label: string;
};

type MiniChartProps = React.ComponentProps<"div"> & {
  title: string;
  planned: MiniChartBar;
  actual: MiniChartBar;
  color?: string;
  menuOptions?: string[];
  selectedMenuOption?: string;
  onMenuChange?: (value: string) => void;
};

const HATCH_ID = "mini-chart-hatch";
const MAX_BAR_HEIGHT = 180;

function MiniChart({
  className,
  title,
  planned,
  actual,
  color = "#3D8E8C",
  menuOptions,
  selectedMenuOption,
  onMenuChange,
  ...props
}: MiniChartProps) {
  const maxValue = Math.max(planned.value, actual.value, 1);
  const plannedHeight = (planned.value / maxValue) * MAX_BAR_HEIGHT;
  const actualHeight = (actual.value / maxValue) * MAX_BAR_HEIGHT;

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
        {menuOptions && menuOptions.length > 0 ? (
          <Select.Root
            value={selectedMenuOption}
            onValueChange={onMenuChange}
          >
            <Select.Trigger
              className={cn(
                "inline-flex size-8 cursor-pointer items-center justify-center rounded-full",
                "border bg-background shadow-xs outline-none",
                "hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
              )}
            >
              <Select.Icon>
                <ChevronDown className="size-4" />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Content
                className="overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md"
                position="popper"
                sideOffset={4}
              >
                <Select.Viewport className="p-1">
                  {menuOptions.map((option) => (
                    <Select.Item
                      key={option}
                      value={option}
                      className={cn(
                        "relative flex cursor-pointer select-none items-center rounded-sm",
                        "px-3 py-1.5 text-sm outline-none",
                        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
                      )}
                    >
                      <Select.ItemText>{option}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        ) : (
          <div />
        )}
        <span className="text-base font-medium">{title}</span>
      </div>

      {/* Bars */}
      <div className="flex items-end justify-center gap-4 px-6 pt-4 pb-2">
        {/* Planned bar (solid) */}
        <div
          className="w-[100px] rounded-xl"
          style={{
            height: plannedHeight,
            backgroundColor: color,
          }}
        />

        {/* Actual bar (hatched) */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <pattern
              id={HATCH_ID}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-45)"
            >
              <rect width="8" height="8" fill="#f0f0f0" />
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
        </svg>
        <div
          className="w-[100px] overflow-hidden rounded-xl"
          style={{ height: actualHeight }}
        >
          <svg width="100%" height="100%" preserveAspectRatio="none">
            <rect
              width="100%"
              height="100%"
              fill={`url(#${HATCH_ID})`}
            />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-center gap-4 px-6 pb-4">
        <span className="w-[100px] text-center text-sm font-medium">
          {planned.label}
        </span>
        <span className="w-[100px] text-center text-sm font-medium">
          {actual.label}
        </span>
      </div>
    </div>
  );
}

export { MiniChart };
export type { MiniChartProps, MiniChartBar };
