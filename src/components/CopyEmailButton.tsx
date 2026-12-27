"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

type Status = "idle" | "copied" | "failed";

export function CopyEmailButton() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <span className="relative inline-flex">
      <button type="button" onClick={copy} className="btn btn-ghost">
        {status === "copied" ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
        Copy Email
      </button>
      <span role="status">
        <AnimatePresence>
          {status !== "idle" && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute bottom-full left-0 mb-2 rounded-tile bg-accent px-3 py-1.5 text-sm whitespace-nowrap text-on-accent"
            >
              {status === "copied" ? "Copied!" : `Copy it by hand: ${site.email}`}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
