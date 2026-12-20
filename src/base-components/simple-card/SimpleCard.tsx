import type { FunctionComponent } from "react";
import { Button } from "@/src/base-components/button/Button";
import { zeroPad } from "@/src/utils/helpers";
import { ArrowUpRight } from "lucide-motion";

interface ISimpleCardProps {
  showCardNumber?: boolean;
  index?: number;
  title: string;
  subtitle: string;
  button?: {
    text: string;
    href: string;
  };
}

export const SimpleCard: FunctionComponent<ISimpleCardProps> = ({
  subtitle,
  title,
  button,
  index,
  showCardNumber = false,
}) => {
  return (
    <article className="flex justify-between items-start flex-col gap-3 border border-border-strong bg-brand/5 p-6 sm:p-8">
      <div className="flex flex-col gap-2">
        {showCardNumber && index !== undefined && (
          <p className="text-xs tracking-[0.14em] text-brand">
            {zeroPad(index + 1)}
          </p>
        )}
        <h2 className="text-xl font-medium tracking-[0.08em] text-foreground uppercase sm:text-2xl">
          {title}
        </h2>
      </div>

      <p className="text-base leading-relaxed font-light text-muted">
        {subtitle}
      </p>

      {button && (
        <Button
          href={button.href}
          variant="text"
          className="group"
          startIcon={<ArrowUpRight size={20} trigger="parent-hover" />}
        >
          {button.text.toUpperCase()}
        </Button>
      )}
    </article>
  );
};
