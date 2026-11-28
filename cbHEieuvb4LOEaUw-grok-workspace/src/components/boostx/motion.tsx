import { useCallback, useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

import { EASE_CINEMATIC, VIEWPORT_REVEAL } from "./motion-tokens";

interface RevealProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered entrance using GPU-composited transform and opacity only.
 * Always renders a consistent motion element for clean SSR hydration;
 * MotionConfig(reducedMotion="user") suppresses motion when requested.
 */
export function Reveal({ children, delay = 0, y = 20, className, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_REVEAL}
      transition={{ duration: 0.62, delay, ease: EASE_CINEMATIC }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MagneticActionProps {
  children: ReactNode;
  href: string;
  download?: string;
  className?: string;
  strength?: number;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Tactile CTA anchor with subtle pointer-magnetic pull on fine pointers
 * and physical press compression on tap.
 */
export function MagneticLink({
  children,
  href,
  download,
  className = "",
  strength = 6,
  onClick,
  ariaLabel,
}: MagneticActionProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLAnchorElement>) => {
      if (prefersReduced || event.pointerType !== "mouse") return;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const offsetX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const offsetY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      rawX.set(offsetX * strength);
      rawY.set(offsetY * strength);
    },
    [prefersReduced, rawX, rawY, strength],
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.a>
  );
}
