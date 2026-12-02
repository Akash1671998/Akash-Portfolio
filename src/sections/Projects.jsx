import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Tooltip from '@mui/material/Tooltip';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion } from 'framer-motion';

import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import ProjectDialog from '../components/ProjectDialog';
import ProjectIcon from '../components/ProjectIcon';
import { projects } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

function ProjectCard({ project, onOpen }) {
  const theme = useTheme();
  const [from, to] = project.accent;

  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: '22px',
        overflow: 'hidden',
        position: 'relative',
        transition: 'transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s ease, border-color .35s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          borderColor: alpha(from, 0.5),
          boxShadow: `0 28px 56px ${alpha(from, 0.26)}`,
        },
        '&:hover .proj-sheen': { transform: 'translateX(140%)' },
        '&:hover .proj-cta': { opacity: 1, transform: 'translateY(0)' },
      }}
    >
      {/* top accent line */}
      <Box
        sx={{
          height: 4,
          background: `linear-gradient(90deg, ${from}, ${to})`,
        }}
      />

      {/* sheen */}
      <Box
        aria-hidden
        className="proj-sheen"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '55%',
          height: '100%',
          pointerEvents: 'none',
          transform: 'translateX(-140%)',
          transition: 'transform .9s cubic-bezier(.2,.8,.2,1)',
          background: `linear-gradient(100deg, transparent, ${alpha('#fff', theme.palette.mode === 'dark' ? 0.06 : 0.5)}, transparent)`,
        }}
      />

      <CardActionArea onClick={onOpen} sx={{ height: '100%', alignItems: 'stretch' }}>
        <CardContent sx={{ p: { xs: 2.5, md: 3 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Stack direction="row" spacing={1.75} sx={{ alignItems: 'flex-start', mb: 2 }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                flexShrink: 0,
                borderRadius: '16px',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
                background: `linear-gradient(135deg, ${from}, ${to})`,
                boxShadow: `0 10px 24px ${alpha(from, 0.4)}`,
              }}
            >
              <ProjectIcon name={project.icon} />
            </Box>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontSize: 19, lineHeight: 1.25 }}>
                  {project.name}
                </Typography>
                {project.featured && (
                  <Tooltip title="Featured project" arrow>
                    <StarRoundedIcon sx={{ fontSize: 17, color: theme.palette.warning.main }} />
                  </Tooltip>
                )}
              </Stack>
              <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 0.25 }}>
                {project.subtitle}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={0.75} sx={{ mb: 1.75, flexWrap: 'wrap', rowGap: 0.75 }}>
            <Chip
              size="small"
              label={project.category}
              sx={{
                height: 23,
                fontSize: 11.5,
                fontWeight: 600,
                bgcolor: alpha(from, 0.14),
                color: theme.palette.mode === 'dark' ? alpha('#fff', 0.9) : from,
                border: `1px solid ${alpha(from, 0.3)}`,
              }}
            />
            <Chip
              size="small"
              label={project.period}
              variant="outlined"
              sx={{ height: 23, fontSize: 11.5 }}
            />
          </Stack>

          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14.2, mb: 2 }}>
            {project.blurb}
          </Typography>

          <Box sx={{ mb: 2.25 }}>
            {project.highlights.map((h) => (
              <Box key={h} sx={{ display: 'flex', gap: 1, mb: 0.85 }}>
                <CheckRoundedIcon sx={{ fontSize: 15.5, mt: '3px', color: to, flexShrink: 0 }} />
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13.4 }}>
                  {h}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 'auto' }}>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.65, mb: 2 }}>
              {project.tech.slice(0, 4).map((t) => (
                <Chip
                  key={t}
                  label={t}
                  size="small"
                  variant="outlined"
                  sx={{ height: 22, fontSize: 11, borderColor: theme.palette.divider }}
                />
              ))}
              {project.tech.length > 4 && (
                <Chip
                  label={`+${project.tech.length - 4}`}
                  size="small"
                  sx={{ height: 22, fontSize: 11, bgcolor: alpha(to, 0.14), color: 'text.primary' }}
                />
              )}
            </Stack>

            <Box
              className="proj-cta"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                fontWeight: 600,
                fontSize: 14,
                color: from,
                opacity: { xs: 1, md: 0.55 },
                transform: { md: 'translateY(4px)' },
                transition: 'opacity .3s ease, transform .3s ease',
              }}
            >
              <OpenInFullRoundedIcon sx={{ fontSize: 16 }} />
              View full case study
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default function Projects() {
  const theme = useTheme();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [],
  );

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const goContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Portfolio"
        title="Projects that run"
        accent="real operations"
        subtitle="Enterprise products, not tutorials. Open any card for the modules, features and impact behind it."
      />

      <Reveal direction="none">
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: { xs: 4, md: 5 } }}>
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(_, v) => v && setFilter(v)}
            sx={{
              flexWrap: 'wrap',
              gap: 0.75,
              p: 0.6,
              borderRadius: 999,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: alpha(theme.palette.background.paper, 0.6),
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              '& .MuiToggleButtonGroup-grouped': {
                border: 0,
                borderRadius: '999px !important',
                px: 2.1,
                py: 0.8,
                fontSize: 13.5,
                fontWeight: 600,
                textTransform: 'none',
                color: theme.palette.text.secondary,
                '&.Mui-selected': {
                  color: '#fff',
                  background: `linear-gradient(110deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  '&:hover': {
                    background: `linear-gradient(110deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  },
                },
              },
            }}
          >
            {categories.map((c) => (
              <ToggleButton key={c} value={c}>
                {c}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      </Reveal>

      <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <Grid
              key={p.id}
              size={{ xs: 12, sm: 6, lg: 4 }}
              component={motion.div}
              layout
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
            >
              <ProjectCard project={p} onOpen={() => setSelected(p)} />
            </Grid>
          ))}
        </AnimatePresence>
      </Grid>

      <Reveal delay={0.1}>
        <Box sx={{ textAlign: 'center', mt: { xs: 5, md: 7 } }}>
          <Typography color="text.secondary" sx={{ mb: 2, fontSize: 15.5 }}>
            Want the details behind any of these, or something built from scratch?
          </Typography>
          <Button variant="contained" size="large" onClick={goContact}>
            Let&apos;s talk
          </Button>
        </Box>
      </Reveal>

      <ProjectDialog
        project={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        onContact={goContact}
      />
    </Section>
  );
}
