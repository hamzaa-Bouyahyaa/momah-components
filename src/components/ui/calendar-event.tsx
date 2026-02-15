import { ChevronLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { CalendarStatusEvent } from "./calendar-status-event"

type CalendarEventItem = {
  id: string
  title: string
  status: "important" | "unimportant"
  statusLabel?: string
  dayIndex: number
  startHour: number
  durationHours: number
}

type CalendarDay = {
  dayNumber: string
  dayName: string
  isToday?: boolean
}

type CalendarEventProps = React.ComponentProps<"div"> & {
  days: CalendarDay[]
  events: CalendarEventItem[]
  startHour?: number
  endHour?: number
  onBackClick?: () => void
  onEventClick?: (event: CalendarEventItem) => void
}

function formatHourLabel(hour: number): string {
  const display = hour > 12 ? hour - 12 : hour
  const period = hour < 12 ? "Am" : "Pm"
  return `${String(display).padStart(2, "0")} ${period}`
}

function CalendarEvent({
  className,
  days,
  events,
  startHour = 8,
  endHour = 17,
  onBackClick,
  onEventClick,
  ...props
}: CalendarEventProps) {
  const totalHours = endHour - startHour + 1
  const hours = Array.from({ length: totalHours }, (_, i) => startHour + i)
  const totalRows = totalHours * 2
  const columnsTemplate = `repeat(${days.length}, 1fr) 60px`

  return (
    <div
      dir="rtl"
      className={cn(
        "overflow-hidden rounded-xl border bg-card text-card-foreground",
        className
      )}
      {...props}
    >
      {/* Header */}
      <div
        className="grid items-center border-b"
        style={{ gridTemplateColumns: columnsTemplate }}
      >
        {days.map((day, i) => (
          <div
            key={i}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 py-3",
              day.isToday && "rounded-lg bg-teal-100 dark:bg-teal-900/40"
            )}
          >
            <span className="text-lg font-bold">{day.dayNumber}</span>
            <span className="text-xs text-muted-foreground">
              {day.dayName}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-center">
          <Button variant="ghost" size="icon-sm" onClick={onBackClick}>
            <ChevronLeft className="size-5" />
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="overflow-auto">
        <div
          className="relative grid"
          style={{
            gridTemplateColumns: columnsTemplate,
            gridTemplateRows: `repeat(${totalRows}, 32px)`,
          }}
        >
          {/* Grid cells (borders on each hour row) */}
          {hours.map((_, hourIdx) =>
            days.map((_, colIdx) => (
              <div
                key={`cell-${hourIdx}-${colIdx}`}
                className="border-b border-s border-border"
                style={{
                  gridRow: `${hourIdx * 2 + 1} / span 2`,
                  gridColumn: colIdx + 1,
                }}
              />
            ))
          )}

          {/* Time labels */}
          {hours.map((hour, hourIdx) => (
            <div
              key={`time-${hour}`}
              className="flex items-start justify-center border-b pt-2 text-xs text-muted-foreground"
              style={{
                gridRow: `${hourIdx * 2 + 1} / span 2`,
                gridColumn: days.length + 1,
              }}
            >
              {formatHourLabel(hour)}
            </div>
          ))}

          {/* Events */}
          {events.map((event) => {
            const rowStart = (event.startHour - startHour) * 2 + 1
            const rowSpan = Math.round(event.durationHours * 2)
            const column = event.dayIndex + 1
            return (
              <div
                key={event.id}
                className="z-10 p-1"
                style={{
                  gridRow: `${rowStart} / span ${rowSpan}`,
                  gridColumn: column,
                }}
              >
                <CalendarStatusEvent
                  className="h-full cursor-pointer items-start"
                  status={event.status}
                  title={event.title}
                  statusLabel={event.statusLabel}
                  onClick={() => onEventClick?.(event)}
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export { CalendarEvent }
export type { CalendarEventProps, CalendarEventItem, CalendarDay }
