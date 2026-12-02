import { motion, useScroll, useSpring } from 'framer-motion';
import Box from '@mui/material/Box';

/** Thin gradient bar pinned to the top of the viewport, tracking page scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <Box
      component={motion.div}
      style={{ scaleX: width }}
      sx={(t) => ({
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        transformOrigin: '0% 50%',
        zIndex: (th) => th.zIndex.appBar + 2,
        background: `linear-gradient(90deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
      })}
    />
  );
}
