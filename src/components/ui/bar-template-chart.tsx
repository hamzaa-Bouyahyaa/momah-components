import { cn } from "@/lib/utils";

type BarTemplateChartItem = {
  label: string;
  value: number;
  color: string;
};

type BarTemplateChartProps = React.ComponentProps<"div"> & {
  items: BarTemplateChartItem[];
};

function getNiceScale(maxValue: number, tickCount = 6) {
  const roughStep = maxValue / (tickCount - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const residual = roughStep / magnitude;

  let niceStep: number;
  if (residual <= 1.5) niceStep = 1 * magnitude;
  else if (residual <= 3) niceStep = 2 * magnitude;
  else if (residual <= 7) niceStep = 5 * magnitude;
  else niceStep = 10 * magnitude;

  const niceMax = Math.ceil(maxValue / niceStep) * niceStep;
  const ticks: number[] = [];
  for (let i = 0; i <= niceMax; i += niceStep) {
    ticks.push(i);
  }

  return { max: niceMax, ticks };
}

const CHART_HEIGHT = 200;

function BarTemplateChart({
  className,
  items,
  ...props
}: BarTemplateChartProps) {
  const maxValue = Math.max(...items.map((item) => item.value), 1);
  const { max, ticks } = getNiceScale(maxValue);

  return (
    <div dir="ltr" className={cn("flex flex-col", className)} {...props}>
      <div className="flex gap-2">
        {/* Y-axis labels */}
        <div
          className="flex flex-col justify-between text-xs text-foreground"
          style={{ height: `${CHART_HEIGHT}px` }}
        >
          {[...ticks].reverse().map((tick) => (
            <span key={tick} className="leading-none">
              {tick}
            </span>
          ))}
        </div>

        {/* Chart area */}
        <div className="relative flex-1">
          {/* Grid lines */}
          <div
            className="absolute inset-0 flex flex-col justify-between"
            style={{ height: `${CHART_HEIGHT}px` }}
          >
            {ticks.map((tick) => (
              <div
                key={tick}
                className="h-px w-full border-t border-dashed border-foreground/30"
              />
            ))}
          </div>

          {/* Bars */}
          <div
            className="relative flex items-end justify-center gap-6"
            style={{ height: `${CHART_HEIGHT}px` }}
          >
            {items.map((item, index) => {
              const barHeight = max > 0 ? (item.value / max) * CHART_HEIGHT : 0;

              return (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2"
                  style={{ width: `${Math.max(60, 100 / items.length)}px` }}
                >
                  <div
                    className="flex w-full items-start justify-center rounded-t-lg pt-2 text-sm font-bold text-white"
                    style={{
                      height: `${Math.max(barHeight, 30)}px`,
                      backgroundColor: item.color,
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* X-axis labels */}
      <div className="mt-2 flex justify-center gap-6 ps-8">
        {items.map((item, index) => (
          <span
            key={index}
            className="text-center text-xs text-muted-foreground"
            style={{ width: `${Math.max(60, 100 / items.length)}px` }}
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export { BarTemplateChart };
export type { BarTemplateChartProps, BarTemplateChartItem };
