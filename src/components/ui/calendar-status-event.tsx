import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const calendarStatusEventVariants = cva(
  "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm direction-rtl",
  {
    variants: {
      status: {
        important:
          "border-red-200 bg-red-50 text-red-950 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100",
        unimportant:
          "border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100",
      },
    },
    defaultVariants: {
      status: "important",
    },
  }
)

const statusBadgeVariants = cva(
  "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium text-white",
  {
    variants: {
      status: {
        important: "bg-red-700 dark:bg-red-800",
        unimportant: "bg-blue-500 dark:bg-blue-600",
      },
    },
    defaultVariants: {
      status: "important",
    },
  }
)

type CalendarStatusEventProps = React.ComponentProps<"div"> &
  VariantProps<typeof calendarStatusEventVariants> & {
    title: string
    statusLabel?: string
  }

function CalendarStatusEvent({
  className,
  status = "important",
  title,
  statusLabel,
  ...props
}: CalendarStatusEventProps) {
  const label =
    statusLabel ?? (status === "important" ? "مهم" : "غير مهم")

  return (
    <div
      className={cn(calendarStatusEventVariants({ status }), className)}
      {...props}
    >
      <span className={statusBadgeVariants({ status })}>{label}</span>
      <span className="truncate">{title}</span>
    </div>
  )
}

export { CalendarStatusEvent, calendarStatusEventVariants }
