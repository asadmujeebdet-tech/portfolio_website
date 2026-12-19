"use client";

import { useEffect, useRef, useState } from "react";

const VIEWS = [
  { id: "raw", label: "Raw data", note: "Thousands of events, no story yet." },
  { id: "segments", label: "Segments", note: "Similar users grouped together." },
  { id: "trend", label: "Trend", note: "Performance over time, ready to act on." },
  { id: "funnel", label: "Funnel", note: "Where people drop off, step by step." },
] as const;

type ViewId = (typeof VIEWS)[number]["id"];

const COLORS = ["#ffc531", "#f4f7ff", "#ff7a6b", "#55e0c4"];

/** Deterministic pseudo-random numbers, so the shapes look the same on every visit. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function shapes(count: number) {
  const r = seeded(42);
  const gauss = () => (r() + r() + r() - 1.5) / 1.5;
  const out: Record<ViewId, Float32Array> = {
    raw: new Float32Array(count * 3),
    segments: new Float32Array(count * 3),
    trend: new Float32Array(count * 3),
    funnel: new Float32Array(count * 3),
  };
  const centres = [[-2.1, 0.9, 0.6], [1.9, 1.3, -0.8], [-0.4, -1.3, -0.4], [1.6, -0.8, 1.2]];
  const heights = [0.9, 1.4, 1.2, 2.1, 2.6, 3.3, 4.1];
  const total = heights.reduce((a, b) => a + b, 0);

  for (let i = 0; i < count; i++) {
    const j = i * 3;
    const group = i % 4;
    out.raw.set([(r() - 0.5) * 6.6, (r() - 0.5) * 4.6, (r() - 0.5) * 4.4], j);

    const c = centres[group];
    out.segments.set([c[0] + gauss() * 1.05, c[1] + gauss() * 1.05, c[2] + gauss() * 1.05], j);

    // Bars receive points in proportion to their height, so density stays even.
    let pick = r() * total;
    let bar = 0;
    while (pick > heights[bar]) pick -= heights[bar++];
    out.trend.set([(bar - 3) * 0.86 + (r() - 0.5) * 0.48, -2 + pick, (r() - 0.5) * 0.48], j);

    const level = group;
    const radius = [2.6, 1.85, 1.15, 0.55][level] * (0.93 + r() * 0.1);
    const a = r() * Math.PI * 2;
    out.funnel.set([Math.cos(a) * radius, 1.65 - level * 1.15 + (r() - 0.5) * 0.34, Math.sin(a) * radius], j);
  }
  return out;
}

export default function DataField() {
  const mount = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<ViewId>("raw");
  const [failed, setFailed] = useState(false);
  const target = useRef<ViewId>("raw");
  const touched = useRef(false);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = view;
    redraw.current();
  }, [view]);

  // One orchestrated moment: noise resolves into structure, then the field keeps cycling
  // through the views until the visitor takes over.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const order: ViewId[] = ["segments", "trend", "funnel", "segments"];
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      if (touched.current) return;
      setView(order[step % order.length]);
      step++;
      if (!still) timer = setTimeout(next, 4200);
    };
    timer = setTimeout(next, 1300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;

    (async () => {
      const THREE = await import("three");
      const el = mount.current;
      if (!el || cancelled) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        setFailed(true);
        return;
      }

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const count = window.innerWidth < 700 ? 900 : 1600;
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(dpr);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
      const world = new THREE.Group();
      scene.add(world);

      const data = shapes(count);
      const positions = data.raw.slice();
      const colors = new Float32Array(count * 3);
      const colour = new THREE.Color();
      for (let i = 0; i < count; i++) {
        colour.set(COLORS[i % 4]);
        colors.set([colour.r, colour.g, colour.b], i * 3);
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        uniforms: { uScale: { value: 1 } },
        vertexShader: `
          uniform float uScale;
          varying vec3 vColor;
          varying float vDepth;
          void main() {
            vColor = color;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vDepth = clamp((-mv.z - 7.0) / 8.0, 0.0, 1.0);
            gl_PointSize = uScale / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying vec3 vColor;
          varying float vDepth;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.36, d) * (1.0 - vDepth * 0.6);
            gl_FragColor = vec4(vColor, alpha * 0.9);
            #include <colorspace_fragment>
          }`,
      });
      world.add(new THREE.Points(geometry, material));

      const floor = new THREE.GridHelper(8, 8, 0x8fa0ff, 0x8fa0ff);
      floor.position.y = -2.4;
      (floor.material as InstanceType<typeof THREE.Material>).transparent = true;
      (floor.material as InstanceType<typeof THREE.Material>).opacity = 0.22;
      world.add(floor);

      let yaw = -0.45;
      let pitch = 0.16;
      let px = 0;
      let py = 0;
      let scrollTilt = 0;
      let dragX: number | null = null;
      let dragY = 0;
      let visible = true;
      let frame = 0;
      let last = performance.now();

      const draw = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const goal = data[target.current];
        const ease = still ? 1 : 1 - Math.exp(-dt * 3.4);
        for (let i = 0; i < positions.length; i++) positions[i] += (goal[i] - positions[i]) * ease;
        geometry.attributes.position.needsUpdate = true;
        // Gentle sway rather than a full spin keeps the chart readable.
        const sway = still ? 0 : Math.sin(now / 3200) * 0.28;
        world.rotation.set(pitch + scrollTilt + py * 0.12, yaw + sway + px * 0.22, 0);
        renderer.render(scene, camera);
      };
      const loop = (now: number) => {
        draw(now);
        frame = requestAnimationFrame(loop);
      };
      const start = () => {
        cancelAnimationFrame(frame);
        last = performance.now();
        if (still) draw(last);
        else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
      };
      redraw.current = () => still && draw(performance.now());

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        // Pull back on narrow canvases so nothing is clipped.
        camera.position.z = Math.max(9.6, 8.4 / Math.max(camera.aspect, 0.5));
        camera.updateProjectionMatrix();
        material.uniforms.uScale.value = h * dpr * 0.12;
        draw(performance.now());
      };

      const down = (e: PointerEvent) => {
        dragX = e.clientX;
        dragY = e.clientY;
        touched.current = true;
        el.setPointerCapture(e.pointerId);
      };
      const hover = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const b = el.getBoundingClientRect();
        px = (e.clientX - b.left) / b.width - 0.5;
        py = (e.clientY - b.top) / b.height - 0.5;
        if (still) draw(performance.now());
      };
      const onScroll = () => {
        scrollTilt = Math.min(window.scrollY / 1400, 0.45);
        if (still) draw(performance.now());
      };
      const move = (e: PointerEvent) => {
        hover(e);
        if (dragX === null) return;
        yaw += (e.clientX - dragX) * 0.008;
        pitch = Math.max(-0.4, Math.min(0.8, pitch + (e.clientY - dragY) * 0.005));
        dragX = e.clientX;
        dragY = e.clientY;
        if (still) draw(performance.now());
      };
      const up = () => (dragX = null);

      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("pointerleave", () => { px = 0; py = 0; });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", start);
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(frame);
      });
      io.observe(el);
      start();

      dispose = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", start);
        window.removeEventListener("scroll", onScroll);
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
        geometry.dispose();
        material.dispose();
        floor.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      cancelled = true;
      dispose();
    };
  }, []);

  if (failed) return null;

  return (
    <figure className="field">
      <div ref={mount} className="field-canvas" aria-hidden="true" />
      <div className="field-controls" role="group" aria-label="Change the 3D visualization">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => {
              touched.current = true;
              setView(v.id);
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite">
        {VIEWS.find((v) => v.id === view)!.note} Illustrative data, drag to rotate.
      </figcaption>
    </figure>
  );
}
