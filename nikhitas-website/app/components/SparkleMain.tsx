"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const COLORS = ["#FFFDF6", "#F7E3A6", "#F2C4C0", "#FBE8B0"];
const MAX_SPARKLES = 18;
const MIN_DISTANCE = 18;

type Sparkle = { id: number; x: number; y: number; size: number; color: string };

/** Page wrapper that swaps the mouse pointer for a glowing circle with a trail of sparkles. */
export default function SparkleMain({ className, children }: { className: string; children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const last = useRef({ x: -999, y: -999 });
  const nextId = useRef(0);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const placeCursor = () => {
    const main = mainRef.current;
    const cursor = cursorRef.current;
    if (!main || !cursor || !pointer.current) return null;
    const rect = main.getBoundingClientRect();
    const x = pointer.current.x - rect.left;
    const y = pointer.current.y - rect.top;
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
    return { x, y };
  };

  // Keep the circle under a mouse that is still while the page scrolls.
  useEffect(() => {
    const onScroll = () => placeCursor();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.current = { x: event.clientX, y: event.clientY };
    const position = placeCursor();
    if (!position || !cursorRef.current) return;
    cursorRef.current.style.display = "block";

    const { x, y } = position;
    if (Math.hypot(x - last.current.x, y - last.current.y) <= MIN_DISTANCE) return;
    last.current = { x, y };
    const sparkle = {
      id: nextId.current++,
      x: x + Math.random() * 16 - 8,
      y: y + Math.random() * 16 - 8,
      size: 8 + Math.round(Math.random() * 10),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
    setSparkles((current) => [...current.slice(1 - MAX_SPARKLES), sparkle]);
  };

  const onPointerLeave = () => {
    pointer.current = null;
    if (cursorRef.current) cursorRef.current.style.display = "none";
  };

  return (
    <main ref={mainRef} className={className} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {children}
      <div aria-hidden="true" className="sparkle-layer">
        {sparkles.map(({ id, x, y, size, color }) => (
          <svg key={id} viewBox="0 0 24 24" style={{ left: x, top: y, width: size, height: size }}>
            <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill={color} />
          </svg>
        ))}
        <div ref={cursorRef} className="cursor" />
      </div>
    </main>
  );
}
