import { useRef } from "react";
import type { ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useFinePointer } from "../hooks/useFinePointer";

const MAX_TILT = 8; // градусов

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * 3D-наклон карточки за курсором: perspective + rotateX/rotateY.
 * На touch-устройствах и при prefers-reduced-motion рендерится без tilt.
 */
export default function TiltCard({ children, className }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const mx = useMotionValue(0); // -0.5..0.5 по X
  const my = useMotionValue(0); // -0.5..0.5 по Y

  const sx = useSpring(mx, { stiffness: 160, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 160, damping: 18, mass: 0.4 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [MAX_TILT, -MAX_TILT]);

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
