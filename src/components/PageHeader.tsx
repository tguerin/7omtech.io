import type { ReactNode } from "react";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pt-14 pb-10 sm:pt-20">
      <h1 className="max-w-[20ch] text-[36px] leading-[1.1] font-bold tracking-[-0.03em] sm:text-[56px]">{title}</h1>
      {children && <div className="mt-4 max-w-[60ch] text-lg text-muted">{children}</div>}
    </header>
  );
}
