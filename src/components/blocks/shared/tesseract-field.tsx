"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Rotating 4D hypercube (tesseract) wireframe — ported from the finance
 * project's TesseractBackground and retuned to Lumina's indigo accent.
 * Used as the right-hand visual of the `split` hero variant.
 */

// 4D hypercube vertices.
const verts4D: number[][] = [];
for (let i = 0; i < 16; i++) {
  verts4D.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1]);
}

// Edges connect vertices that differ by exactly one coordinate.
const edges4D: number[][] = [];
for (let i = 0; i < 16; i++) {
  for (let j = i + 1; j < 16; j++) {
    let diff = 0;
    for (let k = 0; k < 4; k++) if (verts4D[i][k] !== verts4D[j][k]) diff++;
    if (diff === 1) edges4D.push([i, j]);
  }
}

function rotate4D(v: number[], angles: number[]): number[] {
  let [x, y, z, w] = v;
  let c = Math.cos(angles[0]);
  let s = Math.sin(angles[0]);
  [x, w] = [x * c - w * s, x * s + w * c];
  c = Math.cos(angles[1]);
  s = Math.sin(angles[1]);
  [y, w] = [y * c - w * s, y * s + w * c];
  c = Math.cos(angles[2]);
  s = Math.sin(angles[2]);
  [z, w] = [z * c - w * s, z * s + w * c];
  return [x, y, z, w];
}

function project4Dto3D(v4: number[], distance: number): number[] {
  const w = 1 / (distance - v4[3]);
  return [v4[0] * w, v4[1] * w, v4[2] * w];
}

export function TesseractField({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";

    // Edge lines.
    const positions = new Float32Array(edges4D.length * 6);
    const colors = new Float32Array(edges4D.length * 6);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3).setUsage(THREE.DynamicDrawUsage));

    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(geometry, material);
    scene.add(lines);

    // Vertex points.
    const ptPositions = new Float32Array(16 * 3);
    const ptGeometry = new THREE.BufferGeometry();
    ptGeometry.setAttribute("position", new THREE.BufferAttribute(ptPositions, 3).setUsage(THREE.DynamicDrawUsage));
    const ptMaterial = new THREE.PointsMaterial({
      size: 4,
      color: 0x93a0f4, // Lumina accent-text
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(ptGeometry, ptMaterial);
    scene.add(points);

    // Slow rotation for a subtle, engineered feel.
    const params = { rotXW: 0.12, rotYW: 0.08, rotZW: 0.05, projDist: 3.0, scale: 2.8 };

    let mouseX = 0;
    let mouseY = 0;
    function handleMouseMove(event: MouseEvent) {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    }
    if (!reduceMotion) window.addEventListener("mousemove", handleMouseMove);

    const clock = new THREE.Clock();
    const colorTemp = new THREE.Color();

    function renderFrame(time: number) {
      const angles = [time * params.rotXW, time * params.rotYW, time * params.rotZW];

      const projected: number[][] = [];
      const ptPos = ptGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < 16; i++) {
        const rotated = rotate4D(verts4D[i], angles);
        const p3 = project4Dto3D(rotated, params.projDist);
        projected.push(p3);
        ptPos[i * 3] = p3[0] * params.scale;
        ptPos[i * 3 + 1] = p3[1] * params.scale;
        ptPos[i * 3 + 2] = p3[2] * params.scale;
      }
      ptGeometry.attributes.position.needsUpdate = true;

      const pos = geometry.attributes.position.array as Float32Array;
      const col = geometry.attributes.color.array as Float32Array;
      for (let e = 0; e < edges4D.length; e++) {
        const [a, b] = edges4D[e];
        const pa = projected[a];
        const pb = projected[b];
        pos[e * 6] = pa[0] * params.scale;
        pos[e * 6 + 1] = pa[1] * params.scale;
        pos[e * 6 + 2] = pa[2] * params.scale;
        pos[e * 6 + 3] = pb[0] * params.scale;
        pos[e * 6 + 4] = pb[1] * params.scale;
        pos[e * 6 + 5] = pb[2] * params.scale;

        // Depth-based indigo: hue ~0.64 (Lumina accent) shifting subtly.
        const depth = (pa[2] + pb[2]) * 0.25 + 0.5;
        colorTemp.setHSL(0.63 + depth * 0.06, 0.7, 0.42 + depth * 0.26);
        col[e * 6] = colorTemp.r;
        col[e * 6 + 1] = colorTemp.g;
        col[e * 6 + 2] = colorTemp.b;
        col[e * 6 + 3] = colorTemp.r;
        col[e * 6 + 4] = colorTemp.g;
        col[e * 6 + 5] = colorTemp.b;
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.color.needsUpdate = true;

      lines.rotation.y = mouseX * 0.1;
      lines.rotation.x = mouseY * 0.08;
      points.rotation.y = mouseX * 0.1;
      points.rotation.x = mouseY * 0.08;

      renderer.render(scene, camera);
    }

    let raf = 0;
    function animate() {
      raf = requestAnimationFrame(animate);
      renderFrame(clock.getElapsedTime());
    }

    function handleResize() {
      const width = container!.clientWidth;
      const height = container!.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reduceMotion) renderFrame(1.4);
    }
    handleResize();
    window.addEventListener("resize", handleResize);

    if (reduceMotion) {
      renderFrame(1.4);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      ptGeometry.dispose();
      ptMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={cn("tesseract-field", className)} aria-hidden="true" />;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
