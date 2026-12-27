import type { ReactNode } from "react";

export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-[34px] border-[7px] border-[#0c0a10] bg-black shadow-[0_0_0_1.5px_rgb(255_255_255/0.22),0_30px_50px_-18px_rgb(0_0_0/0.75)] ${className}`}>{children}</div>;
}

/** A row of real screens, with what to look at in each. */
export function Screens({ items, label }: { items: { src: string; caption: string }[]; label: string }) {
  return (
    <ul tabIndex={0} aria-label={label} className="flex snap-x gap-6 overflow-x-auto px-4 pb-6 sm:gap-10 lg:justify-center">
      {items.map(({ src, caption }) => (
        <li key={src} className="w-[220px] shrink-0 snap-center sm:w-[250px]">
          <Phone><img src={src} alt="" width={720} height={1440} loading="lazy" className="w-full" /></Phone>
          <p className="mt-5 text-center text-lg leading-6">{caption}</p>
        </li>
      ))}
    </ul>
  );
}
