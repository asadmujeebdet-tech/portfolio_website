"use client";

import type { PointerEvent, ReactNode } from "react";

/** Leans its content toward the mouse and moves a light across it. Touch and reduced-motion users see it flat. */
export default function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    for (const v of ["--rx", "--ry", "--gx", "--gy"]) e.currentTarget.style.removeProperty(v);
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
