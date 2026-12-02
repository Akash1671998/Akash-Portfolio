import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import { alpha, useTheme } from '@mui/material/styles';

import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import { experience } from '../data/portfolio';

const VISIBLE_POINTS = 4;

function TimelineEntry({ job, isLast }) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);

  const head = job.points.slice(0, VISIBLE_POINTS);
  const rest = job.points.slice(VISIBLE_POINTS);

  const bullet = (text, key) => (
    <Box key={key} sx={{ display: 'flex', gap: 1.4, mb: 1.4 }}>
      <CheckCircleRoundedIcon
        sx={{ fontSize: 17, mt: '4px', color: 'secondary.main', flexShrink: 0 }}
      />
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14.5 }}>
        {text}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', gap: { xs: 2, md: 3.5 }, position: 'relative' }}>
      {/* rail */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flexShrink: 0,
          width: { xs: 40, md: 48 },
        }}
      >
        <Box
          sx={{
            width: { xs: 40, md: 48 },
            height: { xs: 40, md: 48 },
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            color: '#fff',
            background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            boxShadow: `0 10px 26px ${alpha(theme.palette.primary.main, 0.4)}`,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <WorkRoundedIcon sx={{ fontSize: { xs: 19, md: 22 } }} />
        </Box>
        {!isLast && (
          <Box
            sx={{
              flex: 1,
              width: 2,
              my: 1,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.5)}, ${alpha(theme.palette.divider, 0.6)})`,
            }}
          />
        )}
      </Box>

      {/* card */}
      <Box sx={{ flex: 1, pb: isLast ? 0 : { xs: 4, md: 6 } }}>
        <Card
          sx={{
            borderRadius: '22px',
            transition: 'transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: `0 24px 48px ${alpha(theme.palette.primary.main, 0.18)}`,
            },
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              sx={{ justifyContent: 'space-between', alignItems: { sm: 'flex-start' }, gap: 1.5, mb: 1.5 }}
            >
              <Box>
                <Typography variant="h5" sx={{ fontSize: { xs: 19, md: 22 }, mb: 0.5 }}>
                  {job.role}
                </Typography>
                <Typography
                  sx={{ fontSize: 15.5, fontWeight: 600, color: 'primary.main' }}
                >
                  {job.company}
                </Typography>
              </Box>

              <Stack spacing={0.75} sx={{ alignItems: { sm: 'flex-end' }, flexShrink: 0 }}>
                <Chip
                  size="small"
                  icon={<CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />}
                  label={job.period}
                  sx={{
                    fontWeight: 600,
                    fontSize: 12.5,
                    color: job.current ? theme.palette.success.main : 'text.secondary',
                    bgcolor: job.current
                      ? alpha(theme.palette.success.main, 0.12)
                      : alpha(theme.palette.text.primary, 0.05),
                    border: `1px solid ${job.current ? alpha(theme.palette.success.main, 0.3) : theme.palette.divider}`,
                  }}
                />
                <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
                  <PlaceRoundedIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
                  <Typography sx={{ fontSize: 12.5, color: 'text.secondary' }}>
                    {job.location}
                  </Typography>
                </Stack>
              </Stack>
            </Stack>

            <Typography variant="body1" color="text.secondary" sx={{ fontSize: 15, mb: 2.25 }}>
              {job.summary}
            </Typography>

            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
              {job.stack.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  size="small"
                  sx={{
                    fontSize: 12,
                    height: 25,
                    bgcolor: alpha(theme.palette.secondary.main, 0.1),
                    color: 'secondary.main',
                    border: `1px solid ${alpha(theme.palette.secondary.main, 0.24)}`,
                  }}
                />
              ))}
            </Stack>

            <Divider sx={{ mb: 2.25 }} />

            {head.map((p, i) => bullet(p, i))}

            <Collapse in={expanded} timeout={420} unmountOnExit>
              <Box sx={{ pt: 0.25 }}>{rest.map((p, i) => bullet(p, `r${i}`))}</Box>
            </Collapse>

            {rest.length > 0 && (
              <Button
                size="small"
                onClick={() => setExpanded((v) => !v)}
                endIcon={
                  <ExpandMoreRoundedIcon
                    sx={{
                      transition: 'transform .3s ease',
                      transform: expanded ? 'rotate(180deg)' : 'none',
                    }}
                  />
                }
                sx={{ mt: 0.5, px: 1.5 }}
              >
                {expanded ? 'Show less' : `Show ${rest.length} more responsibilities`}
              </Button>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Career"
        title="Where I've"
        accent="shipped software"
        subtitle="Two companies, four years, and a lot of enterprise screens that people use to do their job every day."
      />

      <Box sx={{ maxWidth: 940, mx: 'auto' }}>
        {experience.map((job, i) => (
          <Reveal key={job.id} delay={i * 0.08} amount={0.08}>
            <TimelineEntry job={job} isLast={i === experience.length - 1} />
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}
