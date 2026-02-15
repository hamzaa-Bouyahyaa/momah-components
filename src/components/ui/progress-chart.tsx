import { CircleArrowDown, CircleArrowUp, Ellipsis } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type ProgressChartItem = {
  label: string;
  value: number;
  color: string;
  changePercentage: number;
  changeDirection?: "up" | "down";
};

type ProgressChartProps = React.ComponentProps<"div"> & {
  title: string;
  total: number;
  totalLabel: string;
  items: ProgressChartItem[];
  onMenuClick?: () => void;
};

function ProgressChart({
  className,
  title,
  total,
  totalLabel,
  items,
  onMenuClick,
  ...props
}: ProgressChartProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card p-6 text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        {onMenuClick && (
          <Button variant="ghost" size="icon-sm" onClick={onMenuClick}>
            <Ellipsis className="size-5" />
          </Button>
        )}
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>

      {/* Total */}
      <div className="mt-4">
        <p className="text-4xl font-bold">{total.toLocaleString()}</p>
        <p className="mt-1 text-sm text-muted-foreground">{totalLabel}</p>
      </div>

      {/* Stacked Bar */}
      <div className="mt-6 flex h-10 gap-1 overflow-hidden rounded-lg">
        {items.map((item, index) => {
          const widthPercent = total > 0 ? (item.value / total) * 100 : 0;

          return (
            <div
              key={index}
              className={cn(
                item.color,
                index === 0 && "rounded-s-lg",
                index === items.length - 1 && "rounded-e-lg",
              )}
              style={{ width: `${widthPercent}%` }}
            />
          );
        })}
      </div>

      {/* Stats */}
      <div className="mt-6 flex gap-4">
        {items.map((item, index) => {
          const widthPercent = total > 0 ? (item.value / total) * 100 : 0;
          const ChangeIcon =
            item.changeDirection === "up"
              ? CircleArrowUp
              : item.changeDirection === "down"
                ? CircleArrowDown
                : null;

          return (
            <div
              key={index}
              className="flex flex-col gap-1"
              style={{ width: `${widthPercent}%` }}
            >
              <div className="flex gap-2">
                <div
                  className={cn("w-0.5 shrink-0 self-stretch rounded-full", item.color)}
                />
                <div>
                  <p className="text-2xl font-bold">{item.value.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              </div>
              <div className="ps-2.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-sm font-medium",
                    item.changeDirection === "up"
                      ? "text-green-700 dark:text-green-400"
                      : item.changeDirection === "down"
                        ? "text-red-600 dark:text-red-400"
                        : "text-green-700 dark:text-green-400",
                  )}
                >
                  {ChangeIcon && <ChangeIcon className="size-4" />}
                  {item.changePercentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { ProgressChart };
export type { ProgressChartProps, ProgressChartItem };
