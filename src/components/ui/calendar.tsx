import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./button";

type CalendarProps = React.ComponentProps<"div"> & {
  defaultMonth?: number;
  defaultYear?: number;
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
};

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getCalendarGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const totalDays = new Date(year, month + 1, 0).getDate();

  const rows: (number | null)[][] = [];
  let day = 1;

  for (let row = 0; day <= totalDays; row++) {
    rows[row] = [];
    for (let col = 0; col < 7; col++) {
      if (row === 0 && col < offset) {
        rows[row].push(null);
      } else if (day > totalDays) {
        rows[row].push(null);
      } else {
        rows[row].push(day++);
      }
    }
  }

  return rows;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function Calendar({
  className,
  defaultMonth,
  defaultYear,
  selectedDate: controlledSelected,
  onDateSelect,
  ...props
}: CalendarProps) {
  const now = new Date();
  const [month, setMonth] = useState(defaultMonth ?? now.getMonth());
  const [year, setYear] = useState(defaultYear ?? now.getFullYear());
  const [internalSelected, setInternalSelected] = useState<Date | undefined>(
    controlledSelected,
  );

  const selected = controlledSelected ?? internalSelected;

  const monthName = new Date(year, month).toLocaleString("default", {
    month: "long",
  });
  const rows = getCalendarGrid(year, month);

  function handlePrev() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function handleNext() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  function handleDayClick(day: number) {
    const date = new Date(year, month, day);
    setInternalSelected(date);
    onDateSelect?.(date);
  }

  function isToday(day: number) {
    return isSameDay(new Date(year, month, day), now);
  }

  function isSelected(day: number) {
    return selected ? isSameDay(new Date(year, month, day), selected) : false;
  }

  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6 text-card-foreground",
        className,
      )}
      {...props}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {monthName} {year}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="default"
            size="icon"
            className="rounded-full bg-[#2D6A6A] hover:bg-[#245858]"
            onClick={handlePrev}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="default"
            size="icon"
            className="rounded-full bg-[#2D6A6A] hover:bg-[#245858]"
            onClick={handleNext}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      {/* Day Headers */}
      <div className="mt-6 grid grid-cols-7">
        {DAY_NAMES.map((name) => (
          <div
            key={name}
            className="py-2 text-center text-sm font-medium text-muted-foreground"
          >
            {name}
          </div>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7">
        {rows.map((row, rowIndex) =>
          row.map((day, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="flex items-center justify-center py-3"
            >
              {day !== null && (
                <button
                  type="button"
                  onClick={() => handleDayClick(day)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-full text-lg font-semibold transition-colors",
                    isSelected(day)
                      ? "bg-[#5AAFA5] text-white"
                      : isToday(day)
                        ? "ring-2 ring-[#5AAFA5] text-[#2D6A6A]"
                        : "hover:bg-muted",
                  )}
                >
                  {day}
                </button>
              )}
            </div>
          )),
        )}
      </div>
    </div>
  );
}

export { Calendar };
export type { CalendarProps };
