import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { alpha, useTheme } from '@mui/material/styles';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import BuildRoundedIcon from '@mui/icons-material/BuildRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import { skillGroups } from '../data/portfolio';

const ICONS = {
  code: <CodeRoundedIcon fontSize="small" />,
  storage: <DnsRoundedIcon fontSize="small" />,
  database: <StorageRoundedIcon fontSize="small" />,
  build: <BuildRoundedIcon fontSize="small" />,
};

function SkillBar({ skill, index, active }) {
  const theme = useTheme();
  const reduced = useReducedMotion();

  return (
    <Box sx={{ mb: 2.25 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
        <Typography sx={{ fontSize: 14.5, fontWeight: 500 }}>{skill.name}</Typography>
        <Typography sx={{ fontSize: 13, color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>
          {skill.level}%
        </Typography>
      </Box>
      <Box sx={{ position: 'relative' }}>
        <LinearProgress variant="determinate" value={0} />
        <Box
          component={motion.div}
          key={`${active}-${skill.name}`}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{
            duration: reduced ? 0 : 0.9,
            delay: reduced ? 0 : 0.06 * index,
            ease: [0.22, 1, 0.36, 1],
          }}
          sx={{
            position: 'absolute',
            inset: 0,
            height: 7,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            boxShadow: `0 0 14px ${alpha(theme.palette.primary.main, 0.5)}`,
          }}
        />
      </Box>
    </Box>
  );
}

export default function Skills() {
  const theme = useTheme();
  const [tab, setTab] = useState(0);
  const group = skillGroups[tab];
  const half = Math.ceil(group.skills.length / 2);

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Tech stack"
        title="Skills I use"
        accent="every single day"
        subtitle="Grouped the way I actually work — the frontend I own, the backend I write, the database I tune, and the practices that keep it shippable."
      />

      <Reveal>
        <Card sx={{ borderRadius: '24px', overflow: 'hidden' }}>
          <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, px: { xs: 1, md: 2 } }}>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                '& .MuiTabs-indicator': {
                  height: 3,
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                },
              }}
            >
              {skillGroups.map((g) => (
                <Tab
                  key={g.key}
                  icon={ICONS[g.icon]}
                  iconPosition="start"
                  label={g.label}
                  sx={{ gap: 0.75, fontSize: 14.5 }}
                />
              ))}
            </Tabs>
          </Box>

          <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
            <AnimatePresence mode="wait">
              <Box
                component={motion.div}
                key={group.key}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3.5, maxWidth: 720, fontSize: 15.5 }}
                >
                  {group.blurb}
                </Typography>

                <Grid container spacing={{ xs: 0, md: 5 }}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    {group.skills.slice(0, half).map((s, i) => (
                      <SkillBar key={s.name} skill={s} index={i} active={group.key} />
                    ))}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    {group.skills.slice(half).map((s, i) => (
                      <SkillBar key={s.name} skill={s} index={i + half} active={group.key} />
                    ))}
                  </Grid>
                </Grid>

                <Box sx={{ mt: 2, pt: 3, borderTop: `1px dashed ${theme.palette.divider}` }}>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.9 }}>
                    {group.chips.map((c) => (
                      <Chip
                        key={c}
                        label={c}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: 12.5,
                          transition: 'all .2s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            borderColor: theme.palette.secondary.main,
                            color: theme.palette.secondary.main,
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
            </AnimatePresence>
          </CardContent>
        </Card>
      </Reveal>
    </Section>
  );
}
