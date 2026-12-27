"use client";

import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { createContext, useContext, useRef, type PointerEvent, type ReactNode } from "react";

interface Tilt {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

const TiltContext = createContext<Tilt | null>(null);

interface SceneProps {
  className?: string;
  children: ReactNode;
}

/** A scene whose layers follow the mouse, and drift on their own otherwise. */
export function ParallaxScene({ className = "", children }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 50, damping: 18 });
  const y = useSpring(targetY, { stiffness: 50, damping: 18 });

  useAnimationFrame((time) => {
    if (reduced || !inView) return;
    // Same idle sway as the menus of Itchy Trigger.
    targetX.set(pointer.current?.x ?? Math.sin(time * 0.00045) * 0.5);
    targetY.set(pointer.current?.y ?? Math.sin(time * 0.00031) * 0.3);
  });

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((event.clientX - box.left) / box.width) * 2 - 1,
      y: ((event.clientY - box.top) / box.height) * 2 - 1,
    };
  };

  return (
    <TiltContext value={{ x, y }}>
      <div
        ref={ref}
        onPointerMove={follow}
        onPointerLeave={() => {
          pointer.current = null;
        }}
        className={`relative isolate overflow-hidden ${className}`}
      >
        {children}
      </div>
    </TiltContext>
  );
}

interface LayerProps extends SceneProps {
  /** Movement in pixels at the edge of the scene. Closer layers move more. */
  depth: number;
}

export function Layer({ depth, className = "", children }: LayerProps) {
  const tilt = useContext(TiltContext);
  if (!tilt) throw new Error("Layer must be used inside <ParallaxScene>");
  const x = useTransform(tilt.x, (value) => -value * depth);
  const y = useTransform(tilt.y, (value) => -value * depth * 0.5);
  return <motion.div style={{ x, y }} className={className}>{children}</motion.div>;
}
