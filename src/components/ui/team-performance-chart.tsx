import { Ellipsis } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type TeamMember = {
  name: string;
  avatar: string;
  performance: number; // 0–100
};

type TeamPerformanceChartProps = React.ComponentProps<"div"> & {
  title?: string;
  members: TeamMember[];
  onMenuClick?: () => void;
};

const MAX_BAR_HEIGHT = 200;

const LEVELS = [
  { label: "Top", value: 100 },
  { label: "good", value: 66 },
  { label: "normal", value: 33 },
  { label: "bad", value: 0 },
] as const;

function TeamPerformanceChart({
  className,
  title = "Team performance",
  members,
  onMenuClick,
  ...props
}: TeamPerformanceChartProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6">
        {onMenuClick && (
          <Button variant="ghost" size="icon-sm" onClick={onMenuClick}>
            <Ellipsis className="size-5" />
          </Button>
        )}
        <h3 className="ml-auto text-xl font-bold text-[#1B4D3E]">{title}</h3>
      </div>

      {/* Chart area */}
      <div className="px-6 pt-8 pb-6">
        {/* Y-axis + Bars row */}
        <div className="flex items-end gap-6">
          {/* Y-axis labels */}
          <div
            className="flex shrink-0 flex-col justify-between"
            style={{ height: `${MAX_BAR_HEIGHT}px` }}
          >
            {LEVELS.map((level) => (
              <span
                key={level.label}
                className="text-sm text-muted-foreground leading-none"
              >
                {level.label}
              </span>
            ))}
          </div>

          {/* Bars */}
          <div className="flex flex-1 items-end gap-4">
            {members.map((member, index) => {
              const barHeight = Math.max(
                (member.performance / 100) * MAX_BAR_HEIGHT,
                8,
              );

              return (
                <div
                  key={index}
                  className="relative flex flex-1 justify-center"
                  style={{ height: `${MAX_BAR_HEIGHT}px` }}
                >
                  <div
                    className="absolute bottom-0 w-2 rounded-full"
                    style={{
                      height: `${barHeight}px`,
                      background:
                        "linear-gradient(to top, rgba(147, 197, 253, 0.15), rgba(59, 130, 246, 0.7))",
                    }}
                  />
                  <div
                    className="absolute size-3 rounded-full bg-blue-500"
                    style={{ bottom: `${barHeight - 6}px` }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Baseline at "bad" level */}
        <div className="ml-16 h-px bg-border" />

        {/* Avatars below baseline */}
        <div className="ml-16 mt-4 flex gap-4">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-1.5"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="size-12 rounded-full object-cover"
              />
              <span className="text-sm text-muted-foreground">
                {member.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { TeamPerformanceChart };
export type { TeamPerformanceChartProps, TeamMember };
