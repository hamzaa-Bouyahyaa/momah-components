import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { CalendarEvent } from "./calendar-event";
import type { CalendarDay, CalendarEventItem } from "./calendar-event";

const sampleDays: CalendarDay[] = [
  { dayNumber: "01", dayName: "الاثنين" },
  { dayNumber: "02", dayName: "الثلاثاء", isToday: true },
  { dayNumber: "03", dayName: "الأربعاء" },
  { dayNumber: "04", dayName: "الخميس" },
];

const sampleEvents: CalendarEventItem[] = [
  {
    id: "1",
    title: "زيارة وكالة تنمية القدرات...",
    status: "important",
    dayIndex: 0,
    startHour: 8,
    durationHours: 1.5,
  },
  {
    id: "2",
    title: "اجتماع مع لجنة التطور حو...",
    status: "unimportant",
    dayIndex: 0,
    startHour: 11,
    durationHours: 1,
  },
  {
    id: "3",
    title: "زيارة وكالة تنمية القدرات...",
    status: "important",
    dayIndex: 1,
    startHour: 13,
    durationHours: 2,
  },
  {
    id: "4",
    title: "زيارة وكالة تنمية القدرات...",
    status: "important",
    dayIndex: 2,
    startHour: 11,
    durationHours: 1,
  },
  {
    id: "5",
    title: "زيارة وكالة تنمية القدرات...",
    status: "unimportant",
    dayIndex: 3,
    startHour: 15,
    durationHours: 1,
  },
];

const meta = {
  title: "UI/CalendarEvent",
  component: CalendarEvent,
  parameters: {
    layout: "padded",
  },
  args: {
    onBackClick: fn(),
    onEventClick: fn(),
  },
  argTypes: {
    startHour: { control: { type: "number", min: 0, max: 23 } },
    endHour: { control: { type: "number", min: 1, max: 24 } },
  },
} satisfies Meta<typeof CalendarEvent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    days: sampleDays,
    events: sampleEvents,
  },
};

export const Empty: Story = {
  args: {
    days: sampleDays,
    events: [],
  },
};

export const FullWeek: Story = {
  args: {
    days: [
      { dayNumber: "28", dayName: "الأحد" },
      { dayNumber: "01", dayName: "الاثنين" },
      { dayNumber: "02", dayName: "الثلاثاء", isToday: true },
      { dayNumber: "03", dayName: "الأربعاء" },
      { dayNumber: "04", dayName: "الخميس" },
    ],
    events: sampleEvents,
  },
};

export const DenseSchedule: Story = {
  args: {
    days: sampleDays,
    events: [
      {
        id: "1",
        title: "اجتماع الفريق",
        status: "important",
        dayIndex: 0,
        startHour: 8,
        durationHours: 1,
      },
      {
        id: "2",
        title: "مراجعة المشروع",
        status: "unimportant",
        dayIndex: 0,
        startHour: 10,
        durationHours: 2,
      },
      {
        id: "3",
        title: "ورشة عمل التدريب",
        status: "important",
        dayIndex: 1,
        startHour: 9,
        durationHours: 3,
      },
      {
        id: "4",
        title: "استراحة غداء",
        status: "unimportant",
        dayIndex: 2,
        startHour: 12,
        durationHours: 1,
      },
      {
        id: "5",
        title: "عرض تقديمي",
        status: "important",
        dayIndex: 2,
        startHour: 14,
        durationHours: 2,
      },
      {
        id: "6",
        title: "مكالمة هاتفية",
        status: "unimportant",
        dayIndex: 3,
        startHour: 8,
        durationHours: 1,
      },
      {
        id: "7",
        title: "تحضير التقرير",
        status: "important",
        dayIndex: 3,
        startHour: 15,
        durationHours: 2,
      },
    ],
  },
};

export const AfternoonOnly: Story = {
  args: {
    days: sampleDays,
    events: [
      {
        id: "1",
        title: "اجتماع بعد الظهر",
        status: "important",
        dayIndex: 1,
        startHour: 13,
        durationHours: 2,
      },
    ],
    startHour: 12,
    endHour: 18,
  },
};
