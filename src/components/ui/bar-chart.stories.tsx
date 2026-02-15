import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { BarChart } from "./bar-chart"

const meta = {
  title: "UI/BarChart",
  component: BarChart,
  parameters: {
    layout: "padded",
  },
  args: {
    onMenuClick: fn(),
  },
  argTypes: {
    changeDirection: {
      control: "select",
      options: ["up", "down"],
    },
    total: { control: "number" },
    changePercentage: { control: "number" },
  },
} satisfies Meta<typeof BarChart>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: "عدد القرارات بانتظاري",
    total: 1545,
    changePercentage: 24.3,
    changeDirection: "up",
    changeLabel: "from last month",
    items: [
      { label: "JUL", value: 180 },
      { label: "JUN", value: 160 },
      { label: "MAY", value: 124 },
      { label: "APR", value: 92 },
      { label: "MAR", value: 144 },
      { label: "FEB", value: 132, isActive: true },
      { label: "JAN", value: 68 },
    ],
  },
}

export const FewItems: Story = {
  args: {
    title: "مجالات التركيز الرئيسية",
    total: 1545,
    changePercentage: 24.3,
    changeDirection: "up",
    changeLabel: "from last month",
    items: [
      { label: "الإعداد الستراتيجي", value: 92 },
      { label: "التمكين وبناء القدرات", value: 144 },
      { label: "الموضوعات", value: 132, isActive: true },
      { label: "مراجعة الأداء", value: 68 },
    ],
  },
}

export const Decreasing: Story = {
  args: {
    title: "المهام المكتملة",
    total: 892,
    changePercentage: 12.5,
    changeDirection: "down",
    changeLabel: "from last month",
    items: [
      { label: "JUL", value: 80 },
      { label: "JUN", value: 110 },
      { label: "MAY", value: 140, isActive: true },
      { label: "APR", value: 95 },
      { label: "MAR", value: 120 },
    ],
  },
}

export const SingleItem: Story = {
  args: {
    title: "الإجمالي",
    total: 250,
    changePercentage: 5.0,
    changeDirection: "up",
    changeLabel: "from last week",
    items: [{ label: "هذا الشهر", value: 250, isActive: true }],
  },
}

export const NoMenu: Story = {
  args: {
    title: "عدد القرارات بانتظاري",
    total: 1545,
    changePercentage: 24.3,
    changeDirection: "up",
    changeLabel: "from last month",
    onMenuClick: undefined,
    items: [
      { label: "JUL", value: 180 },
      { label: "JUN", value: 160 },
      { label: "MAY", value: 124 },
      { label: "APR", value: 92 },
      { label: "MAR", value: 144 },
      { label: "FEB", value: 132, isActive: true },
      { label: "JAN", value: 68 },
    ],
  },
}
