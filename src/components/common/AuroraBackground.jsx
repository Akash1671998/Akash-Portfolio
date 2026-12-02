import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';

/**
 * Fixed, non-interactive decorative background: two slowly drifting colour blobs
 * plus a faint grid. Purely CSS so it costs nothing on the main thread.
 */
export default function AuroraBackground() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const p = theme.palette.primary.main;
  const s = theme.palette.secondary.main;

  const gridLine = isDark ? alpha('#8FA0C8', 0.055) : alpha('#0F172A', 0.045);

  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        '@keyframes drift-a': {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(6vw,4vh,0) scale(1.12)' },
        },
        '@keyframes drift-b': {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1.06)' },
          '50%': { transform: 'translate3d(-7vw,-5vh,0) scale(1)' },
        },
      }}
    >
      {/* grid */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px), linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, #000 35%, transparent 85%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 60% at 50% 0%, #000 35%, transparent 85%)',
        }}
      />

      {/* blob 1 */}
      <Box
        sx={{
          position: 'absolute',
          top: '-18vh',
          left: '-10vw',
          width: '62vw',
          height: '62vw',
          maxWidth: 900,
          maxHeight: 900,
          borderRadius: '50%',
          filter: 'blur(90px)',
          background: `radial-gradient(circle at 35% 35%, ${alpha(p, isDark ? 0.42 : 0.3)}, transparent 68%)`,
          animation: 'drift-a 22s ease-in-out infinite',
        }}
      />

      {/* blob 2 */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '-22vh',
          right: '-12vw',
          width: '58vw',
          height: '58vw',
          maxWidth: 860,
          maxHeight: 860,
          borderRadius: '50%',
          filter: 'blur(100px)',
          background: `radial-gradient(circle at 60% 60%, ${alpha(s, isDark ? 0.34 : 0.24)}, transparent 68%)`,
          animation: 'drift-b 28s ease-in-out infinite',
        }}
      />
    </Box>
  );
}
