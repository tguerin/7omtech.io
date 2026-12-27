"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { trackLabels, type ResumeEntry, type Track } from "@/data/resume";
import { scrollToId } from "@/lib/scroll";
import { SmartLink } from "@/components/home/WorkSection";

const TRACKS = Object.keys(trackLabels) as Track[];
const TRACK_COLOR: Record<Track, string> = { job: "#8c9bff", side: "#ff9466", life: "#f3c143", study: "#66cf9c" };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const toMonths = (value: string) => Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7)) - 1;
const formatMonth = (value: string) => `${MONTHS[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}`;

function period({ start, end }: ResumeEntry): string {
  if (start === end) return formatMonth(start);
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "now"}`;
}

function duration({ start, end }: ResumeEntry, now: string): string | null {
  const months = toMonths(end ?? now) - toMonths(start);
  if (months < 2) return null;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr`, rest && `${rest} mo`].filter(Boolean).join(" ");
}

interface CareerMapProps {
  entries: ResumeEntry[];
  now: string;
  isLit: (entry: ResumeEntry) => boolean;
  openId: string | null;
  onSelect: (id: string) => void;
}

/** The whole career at a glance, one lane per track. Each bar opens its entry. */
function CareerMap({ entries, now, isLit, openId, onSelect }: CareerMapProps) {
  const first = Math.min(...entries.map((entry) => Number(entry.start.slice(0, 4))));
  const last = Number(now.slice(0, 4)) + 1;
  const total = (last - first) * 12;
  const percent = (months: number) => ((months - first * 12) / total) * 100;
  const years = Array.from({ length: last - first }, (_, i) => first + i).filter((year) => year % 5 === 0);

  // Small screens scroll: start at the most recent end.
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scroller.current?.scrollTo({ left: scroller.current.scrollWidth });
  }, []);

  return (
    <div ref={scroller} className="glass overflow-x-auto rounded-card p-4 sm:p-6">
      <div className="relative min-w-[720px]">
        {years.map((year) => (
          <div key={year} aria-hidden className="absolute inset-y-0 border-l border-line" style={{ left: `${percent(year * 12)}%` }}>
            <span className="meta pl-1.5">{year}</span>
          </div>
        ))}
        <div className="relative space-y-2 pt-8">
          {TRACKS.map((track) => (
            <div key={track} className="relative h-9">
              {entries.filter((entry) => entry.track === track).map((entry) => {
                const left = percent(toMonths(entry.start));
                const width = percent(toMonths(entry.end ?? now) + 1) - left;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    title={`${entry.title}, ${entry.place}`}
                    aria-label={`${entry.title}, ${entry.place}, ${period(entry)}`}
                    onClick={() => onSelect(entry.id)}
                    className="absolute inset-y-0 min-w-3 overflow-hidden rounded-md px-2 text-left text-xs font-semibold text-[#12131f] transition-[opacity,transform] duration-150 hover:-translate-y-0.5"
                    style={{
                      left: `${left}%`,
                      width: `max(12px, calc(${width}% - 3px))`,
                      // Mixed rather than transparent, because bars overlap.
                      background: `color-mix(in srgb, ${TRACK_COLOR[track]} ${isLit(entry) ? (openId === entry.id ? 100 : 72) : 16}%, var(--surface-high))`,
                      zIndex: width < 2 ? 2 : 1,
                      boxShadow: "0 0 0 2px var(--surface-low)",
                    }}
                  >
                    {width > 8 && <span className="block truncate font-display">{entry.place.split(",")[0]}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResumeTimeline({ entries, now }: { entries: ResumeEntry[]; now: string }) {
  const [track, setTrack] = useState<Track | null>(null);
  const [skill, setSkill] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>("betclic");
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  const skills = useMemo(() => {
    const counts = new Map<string, number>();
    entries.forEach((entry) => entry.skills.forEach((name) => counts.set(name, (counts.get(name) ?? 0) + 1)));
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [entries]);

  const isLit = (entry: ResumeEntry) => (!track || entry.track === track) && (!skill || entry.skills.includes(skill));
  const visible = entries.filter(isLit);

  const select = (id: string) => {
    setTrack(null);
    setSkill(null);
    setOpenId(id);
    // Waits for filtered entries to come back before measuring.
    setTimeout(() => scrollToId(id), 60);
  };

  // Deep links such as /resume/#zenly open their entry.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!entries.some((entry) => entry.id === id)) return;
    const timer = setTimeout(() => {
      setOpenId(id);
      setTimeout(() => scrollToId(id), 60);
    }, 0);
    return () => clearTimeout(timer);
  }, [entries]);

  return (
    <>
      <CareerMap entries={entries} now={now} isLit={isLit} openId={openId} onSelect={select} />

      <div className="mt-6 flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
        {[null, ...TRACKS].map((key) => (
          <button
            key={key ?? "all"}
            type="button"
            aria-pressed={track === key}
            onClick={() => setTrack(key)}
            className={`flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-150 ${track === key ? "border-accent text-ink" : "border-line text-muted hover:text-ink"}`}
          >
            {key && <span className="size-2 rounded-full" style={{ background: TRACK_COLOR[key] }} />}
            {key ? trackLabels[key] : "Everything"}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-14">
        <div>
          <ol ref={listRef} className="relative space-y-3 pl-8 sm:pl-10">
            <li aria-hidden className="absolute inset-y-2 left-[7px] w-px bg-line">
              <motion.span className="absolute inset-0 origin-top bg-accent" style={{ scaleY: progress }} />
            </li>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((entry) => {
                const open = openId === entry.id;
                const length = duration(entry, now);
                return (
                  <motion.li
                    key={entry.id}
                    id={entry.id}
                    layout="position"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative"
                  >
                    <span
                      aria-hidden
                      className="absolute top-6 -left-8 size-[15px] rounded-full border-2 bg-surface sm:-left-10"
                      style={{ borderColor: TRACK_COLOR[entry.track], background: open ? TRACK_COLOR[entry.track] : undefined }}
                    />
                    <div className={`rounded-card border transition-colors duration-200 ${open ? "border-line-strong bg-surface-mid/70" : "border-transparent hover:bg-surface-low"}`}>
                      <h2>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`${entry.id}-details`}
                          onClick={() => setOpenId(open ? null : entry.id)}
                          className="flex w-full items-start justify-between gap-4 rounded-card p-4 text-left sm:px-6"
                        >
                          <span>
                            <span className="meta block">{period(entry)}{length && <span className="text-ink"> · {length}</span>}</span>
                            <span className="mt-1 block text-xl leading-7 font-semibold tracking-tight">{entry.title}</span>
                            <span className="block font-sans text-base font-normal text-muted">{entry.place}</span>
                          </span>
                          <ChevronDown aria-hidden size={20} className={`mt-1 shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                        </button>
                      </h2>
                      {open && (
                        <motion.div
                          id={`${entry.id}-details`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                          className="px-4 pb-5 sm:px-6 sm:pb-6"
                        >
                          <p>{entry.summary}</p>
                          {entry.highlights.length > 0 && (
                            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-accent">
                              {entry.highlights.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                          )}
                          {entry.skills.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-1.5">
                              {entry.skills.map((name) => <li key={name} className="tag">{name}</li>)}
                            </ul>
                          )}
                          {entry.links && (
                            <div className="mt-3 flex flex-wrap gap-x-6">
                              {entry.links.map((link) => (
                                <SmartLink key={link.href} link={link} className="inline-flex min-h-11 items-center gap-1 font-display text-sm font-semibold text-accent hover:underline hover:underline-offset-4" />
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
          {visible.length === 0 && (
            <p className="mt-4 text-muted">
              Nothing matches both filters.{" "}
              <button type="button" className="min-h-11 text-accent underline underline-offset-4" onClick={() => { setTrack(null); setSkill(null); }}>Show everything</button>
            </p>
          )}
        </div>

        <aside className="order-first lg:order-none">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-xl font-semibold tracking-tight">Filter by Skill</h2>
            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by skill">
              {skills.map(([name, count]) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={skill === name}
                  onClick={() => setSkill(skill === name ? null : name)}
                  className={`min-h-9 rounded-full border px-3 text-sm transition-colors duration-150 ${skill === name ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-line-strong hover:text-ink"}`}
                >
                  {name} <span className="opacity-70">{count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
