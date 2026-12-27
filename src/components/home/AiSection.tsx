import { Bot, FileCheck2, ShieldCheck } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: FileCheck2,
    title: "I set the contract",
    text: "Architecture, types and project rules come first. A wrong guess becomes a compile error, not a bug in production.",
  },
  {
    icon: Bot,
    title: "Agents do the legwork",
    text: "Wiring, refactoring, tests, tooling. They read the code, run it and fix their own mistakes in the loop.",
  },
  {
    icon: ShieldCheck,
    title: "I answer for the result",
    text: "Automated checks, real devices, then my own review. If my name is on it, I understand it.",
  },
];

export function AiSection() {
  return (
    <div className="rounded-card bg-ink p-6 text-surface sm:p-12">
      <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] sm:text-4xl sm:leading-[42px]">How I Work with AI</h2>
      <p className="mt-3 max-w-[68ch] text-[#b9bbd0]">
        AI agents are part of my daily toolkit, on client missions and on my own games. They give me speed. Over a decade of
        mobile experience tells me what is good enough to ship.
      </p>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon aria-hidden size={24} strokeWidth={1.6} className="text-[#a3acff]" />
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 text-[15px] leading-6 text-[#b9bbd0]">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 grid gap-x-10 gap-y-5 border-t border-white/20 pt-6 md:grid-cols-2">
        <p className="text-[15px] leading-6">
          <strong className="font-display font-semibold">On your project:</strong>{" "}
          <span className="text-[#b9bbd0]">AI only within the rules you set for your code and your data.</span>
        </p>
        <p className="text-[15px] leading-6">
          <strong className="font-display font-semibold">On my games:</strong>{" "}
          <span className="text-[#b9bbd0]">every test build must pass its automated tests, then run on an Android emulator, before a tester sees it.</span>
        </p>
      </div>
      <Link href="/devlogs/rive-viewmodel-generator/" className="btn mt-7 bg-surface text-ink whitespace-normal!">
        See It in Practice: Rive and a Coding Agent
      </Link>
    </div>
  );
}
