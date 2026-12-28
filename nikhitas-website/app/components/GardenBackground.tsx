"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fireflies } from "../data/fireflies";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Garden photo pinned behind the page, crossfading day → sunset → night with scroll progress. */
export default function GardenBackground() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgress(Math.round((window.scrollY / max) * 100) / 100);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const golden = clamp((progress - 0.2) / 0.22);
  const dusk = clamp((progress - 0.64) / 0.22);

  return (
    <div aria-hidden="true" className="garden">
      <Image src="/assets/garden-day.jpg" alt="" fill unoptimized preload />
      <Image src="/assets/garden-sunset.jpg" alt="" fill unoptimized loading="eager" style={{ opacity: golden }} />
      <Image src="/assets/garden-night.jpg" alt="" fill unoptimized loading="eager" style={{ opacity: dusk }} />
      <div className="garden-tint" />
      <div className="fireflies" style={{ opacity: dusk }}>
        {fireflies.map(([left, top, size, drift, driftDelay, twinkle, twinkleDelay]) => (
          <span
            key={`${left}-${top}`}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              animationDuration: `${drift}s, ${twinkle}s`,
              animationDelay: `${driftDelay}s, ${twinkleDelay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
