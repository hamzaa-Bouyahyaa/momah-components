import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { QualityChart } from "./quality-chart";

const meta = {
  title: "UI/QualityChart",
  component: QualityChart,
  parameters: {
    layout: "padded",
  },
  argTypes: {
    score: { control: { type: "range", min: 0, max: 100, step: 1 } },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof QualityChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleReasons = [
  "Meeting started 15 minutes late due to delayed participants, reducing effective discussion time significantly.",
  "No clear agenda was shared beforehand, leading to unfocused discussions and frequent topic changes.",
  "Key stakeholders were absent, preventing critical decisions from being made during the session.",
];

export const Default: Story = {
  args: {
    title: "Meeting Quality Index",
    score: 25,
    qualityLabel: "Bad",
    reasons: sampleReasons,
    onArrowClick: fn(),
  },
};

export const Good: Story = {
  args: {
    title: "Meeting Quality Index",
    score: 65,
    qualityLabel: "Good",
    reasons: [
      "Agenda was well-structured but some items ran over the allocated time.",
      "Most participants were engaged, though a few joined late.",
    ],
    onArrowClick: fn(),
  },
};

export const Excellent: Story = {
  args: {
    title: "Meeting Quality Index",
    score: 92,
    qualityLabel: "Excellent",
    onArrowClick: fn(),
  },
};

export const NoReasons: Story = {
  args: {
    title: "Meeting Quality Index",
    score: 40,
    qualityLabel: "Normal",
    onArrowClick: fn(),
  },
};

export const NoArrow: Story = {
  args: {
    title: "Meeting Quality Index",
    score: 25,
    qualityLabel: "Bad",
    reasons: sampleReasons,
  },
};

export const Arabic: Story = {
  args: {
    title: "مؤشر جودة الاجتماع",
    score: 25,
    qualityLabel: "Bad",
    reasonsTitle: "الأسباب",
    reasonsDir: "rtl",
    reasons: [
      "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إليت. سيد دو إيوسمد تمبور إنسيديدونت أوت لابوري إت دولوري ماجنا أليكا.",
      "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إليت. سيد دو إيوسمد تمبور إنسيديدونت أوت لابوري إت دولوري ماجنا أليكا.",
      "لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسيسينغ إليت. سيد دو إيوسمد تمبور إنسيديدونت أوت لابوري إت دولوري ماجنا أليكا.",
    ],
    onArrowClick: fn(),
  },
};
