import { ChevronDown } from "lucide-react";
import { Select } from "radix-ui";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type BarPercentageChartItem = {
  label: string;
  change: number;
};

type BarPercentageChartProps = React.ComponentProps<"div"> & {
  title: string;
  items: BarPercentageChartItem[];
  menuOptions?: string[];
  selectedMenuOption?: string;
  onMenuChange?: (value: string) => void;
  ctaLabel?: string;
  onCtaClick?: () => void;
};

const MAX_BAR_HEIGHT = 200;
const MIN_BAR_HEIGHT = 40;

function BarPercentageChart({
  className,
  title,
  items,
  menuOptions,
  selectedMenuOption,
  onMenuChange,
  ctaLabel,
  onCtaClick,
  ...props
}: BarPercentageChartProps) {
  const maxChange = Math.max(...items.map((item) => item.change));
  const maxAbsChange = Math.max(
    ...items.map((item) => Math.abs(item.change)),
    1,
  );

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
      <div className="flex items-center justify-between px-6 pt-6">
        <h3 className="text-lg font-bold">{title}</h3>
        {menuOptions && menuOptions.length > 0 && (
          <div dir="ltr">
            <Select.Root
              value={selectedMenuOption}
              onValueChange={onMenuChange}
            >
              <Select.Trigger
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border bg-background",
                  "px-3 h-8 text-sm font-medium shadow-xs cursor-pointer",
                  "hover:bg-accent hover:text-accent-foreground",
                  "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                )}
              >
                <Select.Value />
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
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="flex items-end justify-center gap-4 px-6 pt-8 pb-4">
        {items.map((item, index) => {
          const barHeight =
            (Math.abs(item.change) / maxAbsChange) * MAX_BAR_HEIGHT;
          const isFilled = item.change === maxChange;
          const isPositive = item.change >= 0;

          return (
            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-2"
            >
              {/* Bar with badge */}
              <div
                className={cn(
                  "relative w-full rounded-2xl",
                  isFilled ? "bg-[#1B4D3E]" : "bg-[#D9D9D999]",
                )}
                style={{
                  height: `${Math.max(barHeight, MIN_BAR_HEIGHT)}px`,
                }}
              >
                <span
                  className={cn(
                    "absolute top-1/2 left-15 -translate-x-1/2 -translate-y-1/2",
                    "rounded-full px-1 py-1 text-xs font-semibold text-white",
                    isPositive ? "bg-[#00A79D]" : "bg-[#D34747]",
                  )}
                >
                  <span dir="ltr">
                    {isPositive ? "+" : ""}
                    {`${item.change}%`}
                  </span>
                </span>
              </div>

              {/* Label */}
              <span className="text-sm text-muted-foreground">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTA Button */}
      {ctaLabel && (
        <div className="px-6 pb-6 pt-2">
          <Button
            variant="default"
            className="h-12 w-full rounded-xl text-base font-bold"
            onClick={onCtaClick}
          >
            {ctaLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export { BarPercentageChart };
export type { BarPercentageChartProps, BarPercentageChartItem };
