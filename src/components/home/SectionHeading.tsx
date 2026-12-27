import type { ReactNode } from "react";

export function SectionHeading({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] sm:text-4xl sm:leading-[42px]">{title}</h2>
        {text && <p className="mt-2 max-w-[60ch] text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}
