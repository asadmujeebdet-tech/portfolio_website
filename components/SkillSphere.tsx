"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tools on a rotating 3D sphere. The list is real DOM (readable, selectable, works without JS);
 * script only positions it. Drag to spin. Reduced-motion users get a plain tag list.
 */
export default function SkillSphere({ tools }: { tools: string[] }) {
  const box = useRef<HTMLUListElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(el.children) as HTMLElement[];
    const n = items.length;
    // Fibonacci sphere: evenly spread points.
    const pts = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });

    let ax = 0.002; // angular velocity
    let ay = 0.004;
    let rotX = 0.3;
    let rotY = 0;
    let radius = 150;
    let drag: { x: number; y: number } | null = null;
    let visible = true;
    let frame = 0;

    const render = () => {
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY);
      items.forEach((item, i) => {
        const [x, y, z] = pts[i];
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 far, 1 near
        item.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${0.6 + depth * 0.55})`;
        item.style.opacity = String(0.18 + depth * depth * 0.82);
        item.style.zIndex = String(Math.round(depth * 100));
      });
    };
    const loop = () => {
      if (!drag) {
        rotY += ay;
        rotX += ax;
        ax *= 0.97; ay += (0.004 - ay) * 0.03; // settle back to a slow spin
        ax += (0.0006 - ax) * 0.03;
      }
      render();
      frame = requestAnimationFrame(loop);
    };
    const resize = () => { radius = Math.max(90, Math.min(el.clientWidth, el.clientHeight) / 2 - 36); render(); };
    const down = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      ay = (e.clientX - drag.x) * 0.004; ax = -(e.clientY - drag.y) * 0.004;
      rotY += ay; rotX += ax;
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag = null);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    const ro = new ResizeObserver(resize);

    setLive(true);
    resize();
    ro.observe(el);
    io.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      setLive(false);
    };
  }, []);

  return (
    <ul ref={box} className={live ? "sphere live" : "sphere"} aria-label="Tools I use">
      {tools.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}
