import type { Meta, StoryObj } from "@storybook/react-vite"
import { fn } from "storybook/test"
import { TriangleAlert } from "lucide-react"
import { DirectivesCard } from "./directives-card"
import settingIcon from "@/assets/setting.svg"
import redirectionIcon from "@/assets/redirection.svg"

const sampleItems = [
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "تنظيم والتحضير للاجتماعات الرسمية",
    description:
      "يتعين برمجة الاجتماعات مسبقًا وإشعار جميع المشاركين بالموعد والمكان والموضوعات المطروحة للنقاش",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "متابعة تنفيذ القرارات الإدارية",
    description:
      "يجب متابعة جميع القرارات الإدارية الصادرة والتأكد من تنفيذها في الوقت المحدد",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "إعداد التقارير الدورية",
    description:
      "تقديم تقارير شهرية عن مستوى الإنجاز والتقدم في تحقيق الأهداف المحددة",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "تطوير الكفاءات والمهارات",
    description:
      "العمل على تطوير مهارات الموظفين من خلال برامج تدريبية متخصصة",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "تحسين بيئة العمل",
    description:
      "اتخاذ الإجراءات اللازمة لتحسين بيئة العمل وتعزيز رضا الموظفين",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
  {
    icon: <img src={settingIcon} alt="" className="size-10" />,
    title: "مراجعة السياسات والإجراءات",
    description:
      "مراجعة وتحديث السياسات والإجراءات الداخلية بشكل دوري لضمان فعاليتها",
    buttonLabel: "الاطلاع على التوجيهات",
    buttonIcon: <img src={redirectionIcon} alt="" className="size-4" />,
    onButtonClick: fn(),
  },
]

const meta = {
  title: "UI/DirectivesCard",
  component: DirectivesCard,
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "custom",
      values: [{ name: "custom", value: "#D4D4D4" }],
    },
  },
  args: {
    onShowMore: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 500 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DirectivesCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    icon: <TriangleAlert className="size-8 text-amber-400" />,
    count: 45,
    title: "التوجيهات المتعثرة",
    subtitle: "يمكن لمعاليكم الاطلاع على التوجيهات المتعثرة.",
    showMoreLabel: "عرض المزيد",
    items: sampleItems,
  },
}

export const FewItems: Story = {
  args: {
    icon: <TriangleAlert className="size-8 text-amber-400" />,
    count: 3,
    title: "التوجيهات المتعثرة",
    subtitle: "يمكن لمعاليكم الاطلاع على التوجيهات المتعثرة.",
    showMoreLabel: "عرض المزيد",
    items: sampleItems.slice(0, 3),
  },
}

export const SingleItem: Story = {
  args: {
    icon: <TriangleAlert className="size-8 text-amber-400" />,
    count: 1,
    title: "التوجيهات المتعثرة",
    subtitle: "يمكن لمعاليكم الاطلاع على التوجيهات المتعثرة.",
    showMoreLabel: "عرض المزيد",
    items: sampleItems.slice(0, 1),
  },
}
