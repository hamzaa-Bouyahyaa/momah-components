import { cn } from "@/lib/utils";

type ActionCardProps = React.ComponentProps<"div"> & {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  buttonIcon?: React.ReactNode;
  onButtonClick?: () => void;
};

function ActionCard({
  className,
  icon,
  title,
  description,
  buttonLabel,
  buttonIcon,
  onButtonClick,
  ...props
}: ActionCardProps) {
  return (
    <div
      dir="rtl"
      className={cn(
        "overflow-hidden rounded-xl border bg-[#F6F9FD] text-card-foreground",
        className,
      )}
      {...props}
    >
      <div className="p-6">
        {/* Icon */}
        <div className="flex justify-start">{icon}</div>

        {/* Content */}
        <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </div>

      {/* CTA Button */}
      <div className="px-6 pb-6">
        <button
          onClick={onButtonClick}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00A79D] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4A9A92]"
        >
          {buttonIcon}
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}

export { ActionCard };
export type { ActionCardProps };
