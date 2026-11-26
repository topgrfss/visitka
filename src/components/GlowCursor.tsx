import { useEffect, useRef, useState } from "react";
import { useFinePointer } from "../hooks/useFinePointer";

/**
 * Мягкое фиолетово-циановое свечение, следующее за курсором
 * (radial-gradient + lerp, mix-blend-mode: screen).
 * Отключается на touch-устройствах и при prefers-reduced-motion.
 */
export default function GlowCursor() {
  const fine = useFinePointer();
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = fine && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let tx = -1000;
    let ty = -1000;
    let x = -1000;
    let y = -1000;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (x < -500) {
        // первый кадр — без «прилёта» из угла
        x = tx;
        y = ty;
      }
    };

    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-50 h-[500px] w-[500px] rounded-full mix-blend-screen will-change-transform"
      style={{
        background:
          "radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, rgba(6, 182, 212, 0.09) 38%, transparent 70%)",
      }}
    />
  );
}
