import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { TeamPerformanceChart } from "./team-performance-chart";

const meta = {
  title: "UI/TeamPerformanceChart",
  component: TeamPerformanceChart,
  parameters: {
    layout: "padded",
  },
  args: {
    onMenuClick: fn(),
  },
} satisfies Meta<typeof TeamPerformanceChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Team performance",
    members: [
      {
        name: "Majd",
        avatar: "https://i.pravatar.cc/100?img=11",
        performance: 62,
      },
      {
        name: "Hind",
        avatar: "https://i.pravatar.cc/100?img=32",
        performance: 88,
      },
      {
        name: "Rami",
        avatar: "https://i.pravatar.cc/100?img=14",
        performance: 45,
      },
      {
        name: "Badr",
        avatar: "https://i.pravatar.cc/100?img=59",
        performance: 95,
      },
      {
        name: "Fahd",
        avatar: "https://i.pravatar.cc/100?img=53",
        performance: 68,
      },
      {
        name: "Karam",
        avatar: "https://i.pravatar.cc/100?img=60",
        performance: 64,
      },
      {
        name: "Said",
        avatar: "https://i.pravatar.cc/100?img=33",
        performance: 90,
      },
    ],
  },
};

export const FewMembers: Story = {
  args: {
    title: "Team performance",
    members: [
      {
        name: "Majd",
        avatar: "https://i.pravatar.cc/100?img=11",
        performance: 72,
      },
      {
        name: "Hind",
        avatar: "https://i.pravatar.cc/100?img=32",
        performance: 55,
      },
      {
        name: "Badr",
        avatar: "https://i.pravatar.cc/100?img=59",
        performance: 90,
      },
    ],
  },
};

export const NoMenu: Story = {
  args: {
    title: "Team performance",
    onMenuClick: undefined,
    members: [
      {
        name: "Majd",
        avatar: "https://i.pravatar.cc/100?img=11",
        performance: 62,
      },
      {
        name: "Hind",
        avatar: "https://i.pravatar.cc/100?img=32",
        performance: 88,
      },
      {
        name: "Rami",
        avatar: "https://i.pravatar.cc/100?img=14",
        performance: 45,
      },
      {
        name: "Badr",
        avatar: "https://i.pravatar.cc/100?img=59",
        performance: 95,
      },
      {
        name: "Fahd",
        avatar: "https://i.pravatar.cc/100?img=53",
        performance: 68,
      },
      {
        name: "Karam",
        avatar: "https://i.pravatar.cc/100?img=60",
        performance: 64,
      },
      {
        name: "Said",
        avatar: "https://i.pravatar.cc/100?img=33",
        performance: 90,
      },
    ],
  },
};
