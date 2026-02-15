import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Calendar } from "./calendar";

const meta = {
  title: "UI/Calendar",
  component: Calendar,
  parameters: {
    layout: "padded",
  },
  args: {
    onDateSelect: fn(),
  },
  argTypes: {
    defaultMonth: { control: { type: "number", min: 0, max: 11 } },
    defaultYear: { control: "number" },
  },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultMonth: 0,
    defaultYear: 2024,
    selectedDate: new Date(2024, 0, 4),
  },
};

export const February: Story = {
  args: {
    defaultMonth: 1,
    defaultYear: 2024,
  },
};

export const CurrentMonth: Story = {
  args: {},
};

export const PreSelected: Story = {
  args: {
    defaultMonth: 5,
    defaultYear: 2024,
    selectedDate: new Date(2024, 5, 12),
  },
};
