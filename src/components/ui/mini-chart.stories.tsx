import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { MiniChart } from "./mini-chart";

const meta = {
  title: "UI/MiniChart",
  component: MiniChart,
  parameters: {
    layout: "padded",
  },
  args: {
    onMenuChange: fn(),
  },
  argTypes: {
    color: { control: "color" },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 350 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MiniChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "System HQ Visits",
    planned: { value: 80, label: "Planned" },
    actual: { value: 60, label: "Actual" },
    menuOptions: ["Option 1", "Option 2"],
    selectedMenuOption: "Option 1",
  },
};

export const Arabic: Story = {
  args: {
    title: "زيارات مقرات المنظومة",
    planned: { value: 80, label: "المخطط" },
    actual: { value: 60, label: "الفعلي" },
    menuOptions: ["Option 1", "Option 2"],
    selectedMenuOption: "Option 1",
  },
};

export const EqualValues: Story = {
  args: {
    title: "Training Sessions",
    planned: { value: 50, label: "Planned" },
    actual: { value: 50, label: "Actual" },
    menuOptions: ["Option 1", "Option 2"],
    selectedMenuOption: "Option 1",
  },
};

export const ActualHigher: Story = {
  args: {
    title: "Completed Tasks",
    planned: { value: 40, label: "Planned" },
    actual: { value: 75, label: "Actual" },
    menuOptions: ["Option 1", "Option 2"],
    selectedMenuOption: "Option 1",
  },
};

export const NoMenu: Story = {
  args: {
    title: "System HQ Visits",
    planned: { value: 80, label: "Planned" },
    actual: { value: 60, label: "Actual" },
  },
};
