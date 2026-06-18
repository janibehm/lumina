"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Hero particle field — a faithful port of the reference's Three.js
 * scene (lumina-claude/assets/hero.js): a monochrome point grid with a
 * faint indigo center and slow engineered wave drift, subtle mouse
 * parallax, paused when offscreen/hidden, and a static frame under
 * `prefers-reduced-motion`.
 */
export function HeroCanvas({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = host.clientWidth;
    let H = host.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0b0c, 0.052);

    const camera = new THREE.PerspectiveCamera(58, W / H, 0.1, 100);
    camera.position.set(0, 4.4, 11.5);
    camera.lookAt(0, -0.4, 0);

    /* ---- point grid ---- */
    const COLS = 170;
    const ROWS = 64;
    const SX = 0.42;
    const SZ = 0.52;
    const count = COLS * ROWS;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const base = { r: 0.62, g: 0.63, b: 0.67 }; /* faint off-white */
    const acc = { r: 0.43, g: 0.49, b: 0.87 }; /* indigo */

    let k = 0;
    for (let i = 0; i < count; i++) {
      const x = ((i % COLS) - COLS / 2) * SX;
      const z = (Math.floor(i / COLS) - ROWS / 2) * SZ;
      pos[k] = x;
      pos[k + 1] = 0;
      pos[k + 2] = z;
      /* indigo mixed in near the center, falling off in a soft bell */
      const t = Math.exp(-(x * x) / 180 - (z * z) / 120) * 0.85;
      col[k] = base.r + (acc.r - base.r) * t;
      col[k + 1] = base.g + (acc.g - base.g) * t;
      col[k + 2] = base.b + (acc.b - base.b) * t;
      k += 3;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const points = new THREE.Points(geo, mat);
    points.position.y = -1.4;
    scene.add(points);

    /* ---- wave ---- */
    function wave(t: number) {
      const p = geo.attributes.position.array as Float32Array;
      let j = 0;
      for (let n = 0; n < count; n++) {
        const px = p[j];
        const pz = p[j + 2];
        p[j + 1] =
          Math.sin(px * 0.32 + t) * 0.42 +
          Math.cos(pz * 0.48 + t * 0.7) * 0.34 +
          Math.sin((px + pz) * 0.16 + t * 0.45) * 0.26;
        j += 3;
      }
      geo.attributes.position.needsUpdate = true;
    }

    /* ---- subtle mouse parallax ---- */
    let mx = 0;
    let tx = 0;
    function onPointerMove(e: PointerEvent) {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.9;
    }
    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    /* ---- loop, paused when offscreen / hidden ---- */
    let running = true;
    let visible = true;
    let raf: number | null = null;
    const t0 = performance.now();

    function frame(now: number) {
      raf = null;
      if (!running || !visible) return;
      const t = ((now - t0) / 1000) * 0.5;
      wave(t);
      mx += (tx - mx) * 0.04;
      camera.position.x = mx;
      camera.lookAt(0, -0.4, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (!raf && running && visible) raf = requestAnimationFrame(frame);
    }

    function onVisibilityChange() {
      running = !document.hidden;
      start();
    }

    let observer: IntersectionObserver | null = null;

    if (reduceMotion) {
      wave(1.7);
      renderer.render(scene, camera);
    } else {
      document.addEventListener("visibilitychange", onVisibilityChange);
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          start();
        });
        observer.observe(host);
      }
      start();
    }

    function onResize() {
      W = host!.clientWidth;
      H = host!.clientHeight;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H);
      if (reduceMotion) renderer.render(scene, camera);
    }
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer?.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
