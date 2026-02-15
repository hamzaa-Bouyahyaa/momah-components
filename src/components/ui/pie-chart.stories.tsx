import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { PieChart } from "./pie-chart";

const meta = {
  title: "UI/PieChart",
  component: PieChart,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    total: { control: "number" },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PieChart>;

export default meta;
type Story = StoryObj<typeof meta>;

// Screenshot 4 — 3 segments with icon + monthly dropdown
export const Default: Story = {
  args: {
    title: "Meetings stats",
    total: 1247,
    totalLabel: "Meetings total",
    onIconClick: fn(),
    menuLabel: "Monthly",
    segments: [
      {
        label: "Type 1",
        value: 437,
        percentage: 35,
        color: "#2E7D4F",
      },
      {
        label: "Type 2",
        value: 499,
        percentage: 40,
        color: "#1B4D3E",
      },
      {
        label: "Type 3",
        value: 311,
        percentage: 25,
        hatched: true,
        color: "#8ED1D7",
      },
    ],
  },
};

// Screenshot 1 — 3 segments + bar chart below
export const WithBarChart: Story = {
  args: {
    title: "الاجتماعات في يوليو 2025م",
    total: 1247,
    totalLabel: "Meetings total",
    segments: [
      {
        label: "الخطة السنوية",
        value: 437,
        percentage: 35,
        color: "#2E7D4F",
      },
      {
        label: "الزيارات والفعاليات",
        value: 499,
        percentage: 40,
        color: "#1B4D3E",
      },
      {
        label: "اللقاءات الخارجية",
        value: 311,
        percentage: 25,
        hatched: true,
        color: "#8ED1D7",
      },
    ],
    barChartItems: [
      { label: "خارجي", value: 180, color: "#2E7D4F" },
      { label: "داخلي", value: 132, color: "#3D8E8C" },
    ],
  },
};

// Screenshot 3 — 2 segments
export const TwoSegments: Story = {
  args: {
    title: "اجتماعات الأعمال .vs المجالس واللجان في يوليو 2025م",
    total: 1247,
    totalLabel: "Meetings total",
    segments: [
      {
        label: "اجتماعات الأعمال",
        value: 499,
        percentage: 40,
        color: "#1B4D3E",
      },
      {
        label: "المجالس واللجان",
        value: 311,
        percentage: 25,
        hatched: true,
        color: "#8ED1D7",
      },
    ],
  },
};

// Screenshot 2 — 2 segments with custom badge label
export const TwoSegmentsWithBadge: Story = {
  args: {
    title: "الاجتماعات التي تدخل ضمن منهجية (Allocation)",
    total: 1234,
    segments: [
      {
        label: "اجتماعات ضمن Allocation",
        value: 926,
        percentage: 75,
        color: "#1B4D3E",
        badgeLabel: "122.80% اجتماعات ضمن Allocation",
      },
      {
        label: "اجتماعات خارج Allocation",
        value: 308,
        percentage: 25,
        hatched: true,
        color: "#8ED1D7",
      },
    ],
  },
};

// No controls variant
export const NoMenu: Story = {
  args: {
    title: "Meetings stats",
    total: 1247,
    totalLabel: "Meetings total",
    segments: [
      {
        label: "Type 1",
        value: 437,
        percentage: 35,
        color: "#2E7D4F",
      },
      {
        label: "Type 2",
        value: 499,
        percentage: 40,
        color: "#1B4D3E",
      },
      {
        label: "Type 3",
        value: 311,
        percentage: 25,
        hatched: true,
        color: "#8ED1D7",
      },
    ],
  },
};
