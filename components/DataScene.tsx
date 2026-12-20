"use client";

import { useEffect, useRef, useState } from "react";

const HEIGHTS = [1.1, 1.7, 1.45, 2.3, 2.8, 3.4, 4.2];
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);

/** A 3D bar chart that rises, then draws a trend line over it. Purely decorative. */
export default function DataScene() {
  const mount = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dispose = () => {};
    let cancelled = false;

    const boot = async () => {
      const THREE = await import("three");
      const el = mount.current;
      if (!el || cancelled) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: window.innerWidth > 720, alpha: true });
      } catch {
        setFailed(true);
        return;
      }
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth > 720 ? 2 : 1.5));
      el.appendChild(renderer.domElement);
      setReady(true);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const world = new THREE.Group();
      scene.add(world);

      scene.add(new THREE.AmbientLight(0x9db4ff, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(5, 9, 7);
      scene.add(key);
      const rim = new THREE.PointLight(0x6ea8ff, 90, 40);
      rim.position.set(-7, 4, -5);
      scene.add(rim);

      const grid = new THREE.GridHelper(11, 11, 0x6ea8ff, 0x6ea8ff);
      const gridMat = grid.material as InstanceType<typeof THREE.LineBasicMaterial>;
      gridMat.transparent = true;
      gridMat.opacity = 0.2;
      world.add(grid);

      // Bars
      const box = new THREE.BoxGeometry(0.8, 1, 0.8);
      box.translate(0, 0.5, 0);
      const edges = new THREE.EdgesGeometry(box);
      const low = new THREE.Color(0x2a4fb8);
      const high = new THREE.Color(0x7db2ff);
      const bars = HEIGHTS.map((h, i) => {
        const color = low.clone().lerp(high, i / (HEIGHTS.length - 1));
        const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.32, emissive: color, emissiveIntensity: 0.22 });
        const bar = new THREE.Mesh(box, mat);
        bar.position.x = (i - (HEIGHTS.length - 1) / 2) * 1.2;
        bar.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xbcd6ff, transparent: true, opacity: 0.4 })));
        bar.scale.y = 0.001;
        world.add(bar);
        return bar;
      });

      // Trend line over the bar tops, drawn after the bars finish rising
      const points = HEIGHTS.map((h, i) => new THREE.Vector3(bars[i].position.x, h + 0.55, 0));
      const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.4);
      const tube = new THREE.TubeGeometry(curve, 80, 0.055, 8, false);
      const tubeMat = new THREE.MeshBasicMaterial({ color: 0x4ade9c });
      const line = new THREE.Mesh(tube, tubeMat);
      world.add(line);
      const total = tube.index!.count;
      tube.setDrawRange(0, 0);

      const marker = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), new THREE.MeshBasicMaterial({ color: 0x4ade9c }));
      marker.position.copy(points[points.length - 1]);
      marker.visible = false;
      world.add(marker);
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 24, 16),
        new THREE.MeshBasicMaterial({ color: 0x4ade9c, transparent: true, opacity: 0.3 }),
      );
      halo.position.copy(marker.position);
      halo.visible = false;
      world.add(halo);

      let px = 0, py = 0, tx = 0, ty = 0;
      let visible = true;
      let frame = 0;
      const t0 = performance.now();

      const draw = (now: number) => {
        const t = still ? 10 : (now - t0) / 1000;
        bars.forEach((bar, i) => {
          bar.scale.y = Math.max(0.001, HEIGHTS[i] * easeOut((t - 0.2 - i * 0.12) / 0.9));
        });
        const lineP = easeOut((t - 1.5) / 1.3);
        tube.setDrawRange(0, Math.floor((total * lineP) / 3) * 3);
        marker.visible = halo.visible = lineP >= 1;
        if (lineP >= 1) halo.scale.setScalar(1 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.4)));

        px += (tx - px) * 0.06;
        py += (ty - py) * 0.06;
        const sway = still ? 0 : Math.sin(t / 3.5) * 0.16;
        world.rotation.y = -0.62 + sway + px * 0.4;
        world.rotation.x = 0.04 + py * 0.12;
        renderer.render(scene, camera);
      };
      const loop = (now: number) => {
        draw(now);
        frame = requestAnimationFrame(loop);
      };
      const start = () => {
        cancelAnimationFrame(frame);
        if (still) draw(performance.now());
        else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
      };

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        const d = Math.max(17.5, 15.5 / Math.min(camera.aspect, 1.3));
        camera.position.set(0, d * 0.34, d);
        camera.lookAt(0, 1.7, 0);
        camera.updateProjectionMatrix();
        draw(performance.now());
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const b = el.getBoundingClientRect();
        tx = (e.clientX - b.left) / b.width - 0.5;
        ty = (e.clientY - b.top) / b.height - 0.5;
      };
      const leave = () => { tx = 0; ty = 0; };

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      document.addEventListener("visibilitychange", start);
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(frame);
      });
      io.observe(el);
      resize();
      start();

      dispose = () => {
        cancelAnimationFrame(frame);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", start);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          m.geometry?.dispose?.();
          const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // The 3D library is large, so it loads after the page is interactive and never delays the first paint.
    const run = () => { boot().catch(() => setFailed(true)); };
    let handle = 0;
    const idle = "requestIdleCallback" in window;
    const schedule = () => {
      handle = idle ? window.requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 800);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(handle);
      else clearTimeout(handle);
      dispose();
    };
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <div ref={mount} className="scene-canvas" />
      {(failed || !ready) && (
        <svg className="scene-fallback" viewBox="0 0 280 160" role="presentation">
          {HEIGHTS.map((h, i) => (
            <rect key={i} x={14 + i * 38} y={150 - h * 32} width="26" height={h * 32} rx="3" fill="#6ea8ff" opacity={0.35 + i * 0.09} />
          ))}
        </svg>
      )}
    </div>
  );
}
