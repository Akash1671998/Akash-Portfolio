import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import { alpha, useTheme } from '@mui/material/styles';

import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import { education } from '../data/portfolio';

function ScoreRing({ score }) {
  const theme = useTheme();
  const value = parseInt(score, 10) || 0;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
      <CircularProgress
        variant="determinate"
        value={100}
        size={74}
        thickness={3.5}
        sx={{ color: alpha(theme.palette.text.primary, 0.08) }}
      />
      <CircularProgress
        variant="determinate"
        value={value}
        size={74}
        thickness={3.5}
        sx={{
          color: theme.palette.primary.main,
          position: 'absolute',
          left: 0,
          '& .MuiCircularProgress-circle': { strokeLinecap: 'round' },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: 15.5 }}>{score}</Typography>
      </Box>
    </Box>
  );
}

export default function Education() {
  const theme = useTheme();

  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="Where the"
        accent="foundation came from"
        subtitle="Computer applications, start to finish — the theory that the production debugging later made sense of."
      />

      <Grid container spacing={{ xs: 2.5, md: 3.5 }} sx={{ maxWidth: 1000, mx: 'auto' }}>
        {education.map((e, i) => (
          <Grid key={e.degree} size={{ xs: 12, md: 6 }}>
            <Reveal direction={i === 0 ? 'right' : 'left'} delay={i * 0.1}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '22px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: `0 24px 48px ${alpha(theme.palette.primary.main, 0.2)}`,
                  },
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    position: 'absolute',
                    top: -60,
                    right: -60,
                    width: 170,
                    height: 170,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.16)}, transparent 70%)`,
                  }}
                />
                <CardContent sx={{ p: { xs: 2.75, md: 3.5 }, position: 'relative' }}>
                  <Stack direction="row" spacing={2.5} sx={{ alignItems: 'center' }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '14px',
                          display: 'grid',
                          placeItems: 'center',
                          mb: 1.75,
                          color: 'primary.main',
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.26)}`,
                        }}
                      >
                        <SchoolRoundedIcon fontSize="small" />
                      </Box>

                      <Typography variant="h6" sx={{ fontSize: 18, lineHeight: 1.3, mb: 0.85 }}>
                        {e.degree}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: 14.2, mb: 1.75 }}
                      >
                        {e.school}
                      </Typography>

                      <Chip
                        size="small"
                        icon={<CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />}
                        label={e.period}
                        variant="outlined"
                        sx={{ fontSize: 12.5 }}
                      />
                    </Box>

                    <ScoreRing score={e.score} />
                  </Stack>
                </CardContent>
              </Card>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
