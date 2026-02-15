import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { ProgressChart } from "./progress-chart";

const meta = {
  title: "UI/ProgressChart",
  component: ProgressChart,
  parameters: {
    layout: "padded",
  },
  args: {
    onMenuClick: fn(),
  },
  argTypes: {
    total: { control: "number" },
  },
} satisfies Meta<typeof ProgressChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Meetings summary",
    total: 1254,
    totalLabel: "Total meetings",
    items: [
      {
        label: "type",
        value: 600,
        color: "bg-[#1B4D3E]",
        changePercentage: 24.3,
        changeDirection: "up",
      },
      {
        label: "type",
        value: 500,
        color: "bg-[#C2D45E]",
        changePercentage: 0.0,
      },
      {
        label: "type",
        value: 125,
        color: "bg-[#8ED1D7]",
        changePercentage: 16,
        changeDirection: "up",
      },
      {
        label: "type",
        value: 129,
        color: "bg-[#3D8E8C]",
        changePercentage: 5,
        changeDirection: "up",
      },
    ],
  },
};

export const Arabic: Story = {
  args: {
    title: "مجالات التركيز الفرعية",
    total: 122,
    totalLabel: "مجالات التركيز الفرعية",
    items: [
      {
        label: "إدارة الطوارئ والأزمات",
        value: 20,
        color: "bg-[#1B4D3E]",
        changePercentage: 24.3,
        changeDirection: "up",
      },
      {
        label: "الإسكان",
        value: 20,
        color: "bg-[#C2D45E]",
        changePercentage: 0.0,
      },
      {
        label: "التشوه البصري",
        value: 20,
        color: "bg-[#8ED1D7]",
        changePercentage: 16,
        changeDirection: "up",
      },
      {
        label: "الاستدامة المالية",
        value: 20,
        color: "bg-[#3D8E8C]",
        changePercentage: 5,
        changeDirection: "up",
      },
    ],
  },
};

export const TwoItems: Story = {
  args: {
    title: "Task completion",
    total: 750,
    totalLabel: "Total tasks",
    items: [
      {
        label: "Completed",
        value: 520,
        color: "bg-[#1B4D3E]",
        changePercentage: 12.5,
        changeDirection: "up",
      },
      {
        label: "Pending",
        value: 230,
        color: "bg-[#C2D45E]",
        changePercentage: 3.2,
        changeDirection: "down",
      },
    ],
  },
};

export const NoMenu: Story = {
  args: {
    title: "Meetings summary",
    total: 1254,
    totalLabel: "Total meetings",
    onMenuClick: undefined,
    items: [
      {
        label: "type",
        value: 600,
        color: "bg-[#1B4D3E]",
        changePercentage: 24.3,
        changeDirection: "up",
      },
      {
        label: "type",
        value: 500,
        color: "bg-[#C2D45E]",
        changePercentage: 0.0,
      },
      {
        label: "type",
        value: 125,
        color: "bg-[#8ED1D7]",
        changePercentage: 16,
        changeDirection: "up",
      },
      {
        label: "type",
        value: 129,
        color: "bg-[#3D8E8C]",
        changePercentage: 5,
        changeDirection: "up",
      },
    ],
  },
};
