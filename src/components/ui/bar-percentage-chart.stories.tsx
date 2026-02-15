import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { BarPercentageChart } from "./bar-percentage-chart";

const meta = {
  title: "UI/BarPercentageChart",
  component: BarPercentageChart,
  parameters: {
    layout: "padded",
  },
  args: {
    onCtaClick: fn(),
    onMenuChange: fn(),
  },
  argTypes: {
    selectedMenuOption: {
      control: "select",
      options: ["Monthly", "Yearly"],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 440 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BarPercentageChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "إحصائيات عامة",
    menuOptions: ["Monthly", "Yearly"],
    selectedMenuOption: "Monthly",
    ctaLabel: "عرض الإحصائيات الكاملة",
    items: [
      { label: "Jan", change: 2 },
      { label: "Feb", change: 6 },
      { label: "Mar", change: -4 },
      { label: "Apr", change: 2 },
      { label: "May", change: 3 },
    ],
  },
};

export const Yearly: Story = {
  args: {
    title: "إحصائيات عامة",
    menuOptions: ["Monthly", "Yearly"],
    selectedMenuOption: "Yearly",
    ctaLabel: "عرض الإحصائيات الكاملة",
    items: [
      { label: "2021", change: 5 },
      { label: "2022", change: 8 },
      { label: "2023", change: 12 },
      { label: "2024", change: -3 },
      { label: "2025", change: 7 },
    ],
  },
};

export const AllPositive: Story = {
  args: {
    title: "نسبة الإنجاز",
    menuOptions: ["Monthly", "Yearly"],
    selectedMenuOption: "Monthly",
    ctaLabel: "عرض التفاصيل",
    items: [
      { label: "Jan", change: 1 },
      { label: "Feb", change: 3 },
      { label: "Mar", change: 5 },
      { label: "Apr", change: 8 },
      { label: "May", change: 10 },
    ],
  },
};

export const MostlyNegative: Story = {
  args: {
    title: "معدل الحضور",
    menuOptions: ["Monthly"],
    selectedMenuOption: "Monthly",
    ctaLabel: "عرض الإحصائيات الكاملة",
    items: [
      { label: "Jan", change: -2 },
      { label: "Feb", change: -5 },
      { label: "Mar", change: -8 },
      { label: "Apr", change: 3 },
    ],
  },
};

export const NoCta: Story = {
  args: {
    title: "إحصائيات عامة",
    menuOptions: ["Monthly", "Yearly"],
    selectedMenuOption: "Monthly",
    items: [
      { label: "Jan", change: 2 },
      { label: "Feb", change: 6 },
      { label: "Mar", change: -4 },
    ],
  },
};

export const NoMenu: Story = {
  args: {
    title: "إحصائيات عامة",
    ctaLabel: "عرض الإحصائيات الكاملة",
    onMenuChange: undefined,
    items: [
      { label: "Jan", change: 2 },
      { label: "Feb", change: 6 },
      { label: "Mar", change: -4 },
      { label: "Apr", change: 2 },
      { label: "May", change: 3 },
    ],
  },
};
