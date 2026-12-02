import { motion, useReducedMotion } from 'framer-motion';
import Box from '@mui/material/Box';

const OFFSETS = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 36, y: 0 },
  right: { x: -36, y: 0 },
  none: { x: 0, y: 0 },
};

const EASE = [0.22, 1, 0.36, 1];

/**
 * Fades + slides its children into view once, the first time they are scrolled to.
 * Automatically becomes a no-op when the user prefers reduced motion.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.65,
  scale = 1,
  amount = 0.2,
  sx,
  ...rest
}) {
  const reduced = useReducedMotion();
  const offset = OFFSETS[direction] ?? OFFSETS.up;

  if (reduced) {
    return (
      <Box sx={sx} {...rest}>
        {children}
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
      sx={sx}
      {...rest}
    >
      {children}
    </Box>
  );
}

/** Staggers direct children of a list/grid. Pair with <RevealItem />. */
export function RevealGroup({ children, stagger = 0.08, delay = 0, sx, ...rest }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <Box sx={sx} {...rest}>
        {children}
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      sx={sx}
      {...rest}
    >
      {children}
    </Box>
  );
}

export function RevealItem({ children, y = 26, sx, ...rest }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <Box sx={sx} {...rest}>
        {children}
      </Box>
    );
  }

  return (
    <Box
      component={motion.div}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
      }}
      sx={sx}
      {...rest}
    >
      {children}
    </Box>
  );
}
