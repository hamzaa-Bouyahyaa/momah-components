import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { ActionCard } from "./action-card"
import settingIcon from "@/assets/setting.svg"
import redirectionIcon from "@/assets/redirection.svg"

const meta = {
  title: "UI/ActionCard",
  component: ActionCard,
  parameters: {
    layout: "padded",
  },
  args: {
    onButtonClick: fn(),
    icon: <img src={settingIcon} alt="" className="size-10" />,
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ActionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: "تنظيم والتحضير للاجتماعات الرسمية",
    description:
      "يتعين برمجة الاجتماعات مسبقًا وإشعار جميع المشاركين بالموعد والمكان والموضوعات المطروحة للنقاش",
    buttonLabel: "الاطلاع على التوجيهات",
  },
}

export const LongDescription: Story = {
  args: {
    title: "متابعة تنفيذ القرارات الإدارية",
    description:
      "يجب متابعة جميع القرارات الإدارية الصادرة والتأكد من تنفيذها في الوقت المحدد مع إعداد تقارير دورية عن مستوى التقدم والإنجاز في كل مرحلة من مراحل التنفيذ",
    buttonLabel: "عرض التفاصيل",
  },
}
