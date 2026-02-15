import type { Meta, StoryObj } from "@storybook/react-vite"
import { CalendarStatusEvent } from "./calendar-status-event"

const meta = {
  title: "UI/CalendarStatusEvent",
  component: CalendarStatusEvent,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    status: {
      control: "select",
      options: ["important", "unimportant"],
    },
    title: { control: "text" },
    statusLabel: { control: "text" },
  },
} satisfies Meta<typeof CalendarStatusEvent>

export default meta
type Story = StoryObj<typeof meta>

export const Important: Story = {
  args: {
    status: "important",
    title: "زيارة وكالة تنمية القدرات...",
  },
}

export const Unimportant: Story = {
  args: {
    status: "unimportant",
    title: "اجتماع مع لجنة التطور حو...",
  },
}

export const CustomLabel: Story = {
  args: {
    status: "important",
    title: "زيارة وكالة تنمية القدرات...",
    statusLabel: "عاجل",
  },
}

export const LongTitle: Story = {
  args: {
    status: "important",
    title: "زيارة وكالة تنمية القدرات والتطوير المستمر في المنطقة الشرقية",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 280 }}>
        <Story />
      </div>
    ),
  ],
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3" style={{ width: 300 }}>
      <CalendarStatusEvent
        status="important"
        title="زيارة وكالة تنمية القدرات..."
      />
      <CalendarStatusEvent
        status="unimportant"
        title="اجتماع مع لجنة التطور حو..."
      />
    </div>
  ),
}
