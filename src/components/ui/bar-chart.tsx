import { ArrowDown, ArrowUp, Ellipsis } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type BarChartItem = {
  label: string;
  value: number;
  isActive?: boolean;
};

type BarChartProps = React.ComponentProps<"div"> & {
  title: string;
  total: number;
  changePercentage: number;
  changeDirection: "up" | "down";
  changeLabel: string;
  items: BarChartItem[];
  onMenuClick?: () => void;
};

const MAX_BAR_HEIGHT = 180;

function BarChart({
  className,
  title,
  total,
  changePercentage,
  changeDirection,
  changeLabel,
  items,
  onMenuClick,
  ...props
}: BarChartProps) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);
  const ChangeIcon = changeDirection === "up" ? ArrowUp : ArrowDown;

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
      <div className="flex items-start justify-between px-6 pt-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <p className="mt-1 text-3xl font-bold">{total.toLocaleString()}</p>
          <div className="mt-1 flex items-center gap-1 text-sm">
            <span className="text-muted-foreground">{changeLabel}</span>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                changeDirection === "up"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400",
              )}
            >
              {changePercentage}%
              <ChangeIcon className="size-3.5" />
            </span>
          </div>
        </div>
        {onMenuClick && (
          <Button variant="ghost" size="icon-sm" onClick={onMenuClick}>
            <Ellipsis className="size-5" />
          </Button>
        )}
      </div>

      {/* Chart */}
      <div className="flex items-end gap-3 px-6 pt-6 pb-6">
        {items.map((item, index) => {
          const barHeight =
            maxValue > 0 ? (item.value / maxValue) * MAX_BAR_HEIGHT : 0;

          return (
            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className={cn(
                  "flex w-full justify-center pt-5 rounded-xl text-sm font-semibold",
                  item.isActive
                    ? "bg-green-700 text-white dark:bg-green-600"
                    : "bg-[#E7EEEC] text-[#104433]",
                )}
                style={{ height: `${Math.max(barHeight, 40)}px` }}
              >
                {item.value}
              </div>
              <span
                className={cn(
                  "text-center text-xs",
                  item.isActive
                    ? "font-bold text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { BarChart };
export type { BarChartProps, BarChartItem };
