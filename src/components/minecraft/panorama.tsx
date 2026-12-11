"use client";

import { useEffect, useRef } from "react";

/** Each face is laid out at its texture size; the perspective scales it to the screen. */
const FACE = 1024;
/** Vertical field of view of the reference camera. */
const HALF_FOV = (75 / 2) * (Math.PI / 180);
/**
 * The skybox faces as [panorama image, placement, side wall]. They reproduce the original
 * three.js BoxGeometry with materials [px, nx, py, ny, pz, nz] = panorama [1, 3, 4, 5, 0, 2]
 * seen from inside: side walls appear mirrored, the ceiling and floor flipped vertically.
 */
const faces: [number, string, boolean][] = [
  [2, "rotateY(0deg)", true],
  [1, "rotateY(-90deg)", true],
  [0, "rotateY(180deg)", true],
  [3, "rotateY(90deg)", true],
  [4, "rotateX(-90deg)", false],
  [5, "rotateX(90deg)", false],
];
/** Faces are 1% oversized so no hairline seam shows where two meet. */
const OVERLAP = 1.01;
const faceTransform = (placement: string, side: boolean) =>
  `${placement} translateZ(${-FACE / 2}px) scale(${side ? -OVERLAP : OVERLAP}, ${side ? OVERLAP : -OVERLAP})`;

/** Camera at the cube centre, turning at the reference's 0.04 rad/s with a gentle up-and-down sway. */
export function panoramaTransform(elapsed: number, perspective: number) {
  const yaw = elapsed * 0.04;
  const pitch = Math.sin(elapsed * 0.1) * 0.05;
  return `translateZ(${perspective}px) rotateY(${-yaw}rad) rotateX(${pitch}rad)`;
}

/** Six-sided world panorama drawn with CSS 3D transforms (no WebGL library to download). */
export function Panorama({ reduced }: { reduced: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const motion = useRef(reduced);
  useEffect(() => { motion.current = reduced; }, [reduced]);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let stopped = false;
    let failed = false;
    let loaded = 0;
    let perspective = 0;

    const scene = document.createElement("div");
    scene.className = "mc-panorama-scene";
    const camera = document.createElement("div");
    camera.className = "mc-panorama-camera";
    scene.appendChild(camera);
    const images = faces.map(([n, placement, side]) => {
      const face = document.createElement("div");
      face.className = "mc-panorama-face";
      face.style.transform = faceTransform(placement, side);
      camera.appendChild(face);
      const src = `/minecraft/panorama/panorama_${n}_1k.jpg`;
      const image = new Image();
      image.onload = () => {
        if (stopped) return;
        face.style.backgroundImage = `url(${src})`;
        loaded++;
      };
      image.onerror = () => { failed = true; };
      image.src = src;
      return image;
    });
    host.appendChild(scene);

    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    let painted = false;
    const resize = () => {
      if (!host.clientHeight) return;
      perspective = host.clientHeight / 2 / Math.tan(HALF_FOV);
      scene.style.perspective = `${perspective}px`;
      painted = false;
    };
    resize();
    const draw = (now: number) => {
      if (stopped || failed) return;
      if (now - last >= 32) {
        if (!document.hidden && loaded === faces.length && (!motion.current || !painted)) {
          if (!motion.current) elapsed += Math.min(now - last, 100) / 1000;
          camera.style.transform = panoramaTransform(elapsed, perspective);
          scene.style.opacity = "1";
          painted = true;
        }
        last = now;
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      images.forEach(image => { image.onload = null; image.onerror = null; });
      scene.remove();
    };
  }, []);

  return <div className="mc-panorama" ref={container} aria-hidden="true" />;
}
