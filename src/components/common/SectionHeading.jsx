import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, accent, subtitle, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <Box
      sx={{
        textAlign: isCenter ? 'center' : 'left',
        mx: isCenter ? 'auto' : 0,
        maxWidth: isCenter ? 760 : 'none',
        mb: { xs: 5, md: 7 },
      }}
    >
      {eyebrow ? (
        <Reveal direction="down" duration={0.5}>
          <Chip
            label={eyebrow}
            size="small"
            sx={(t) => ({
              mb: 2,
              px: 0.5,
              fontWeight: 600,
              letterSpacing: '.09em',
              textTransform: 'uppercase',
              fontSize: 11,
              color: t.palette.primary.main,
              bgcolor: alpha(t.palette.primary.main, t.palette.mode === 'dark' ? 0.16 : 0.1),
              border: `1px solid ${alpha(t.palette.primary.main, 0.28)}`,
            })}
          />
        </Reveal>
      ) : null}

      <Reveal delay={0.06}>
        <Typography
          variant="h2"
          sx={{ fontSize: { xs: 30, sm: 38, md: 46 }, lineHeight: 1.12 }}
        >
          {title}{' '}
          {accent ? (
            <Box
              component="span"
              sx={(t) => ({
                background: `linear-gradient(100deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              })}
            >
              {accent}
            </Box>
          ) : null}
        </Typography>
      </Reveal>

      {subtitle ? (
        <Reveal delay={0.12}>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mt: 2, fontSize: { xs: 15, md: 16.5 }, maxWidth: 680, mx: isCenter ? 'auto' : 0 }}
          >
            {subtitle}
          </Typography>
        </Reveal>
      ) : null}

      <Reveal delay={0.16} direction="none">
        <Box
          sx={(t) => ({
            mt: 3,
            height: 4,
            width: 76,
            mx: isCenter ? 'auto' : 0,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
          })}
        />
      </Reveal>
    </Box>
  );
}
