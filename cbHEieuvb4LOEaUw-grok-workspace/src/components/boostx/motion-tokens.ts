export const EASE_CINEMATIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.85,
};

export const VIEWPORT_REVEAL = {
  once: true,
  amount: 0.12 as const,
};
