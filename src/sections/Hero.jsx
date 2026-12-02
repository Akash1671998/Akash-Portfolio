import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import { alpha, useTheme } from '@mui/material/styles';
import { motion, useReducedMotion } from 'framer-motion';

import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';

import Section from '../components/common/Section';
import Typewriter from '../components/common/Typewriter';
import CountUp from '../components/common/CountUp';
import Reveal from '../components/common/Reveal';
import { profile, stats } from '../data/portfolio';

const TECH_ORBIT = ['React', 'Django', 'MUI', 'PostgreSQL', 'Redux', 'Spring Boot'];

const CODE_LINES = [
  { t: 'const', c: 'kw' },
  { t: ' akash ', c: 'var' },
  { t: '= {', c: 'pl' },
];

function CodeCard() {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const kw = theme.palette.mode === 'dark' ? '#C4B5FD' : '#7C3AED';
  const str = theme.palette.mode === 'dark' ? '#6EE7B7' : '#047857';
  const key = theme.palette.mode === 'dark' ? '#7DD3FC' : '#0369A1';
  const dim = theme.palette.text.secondary;

  const line = (k, v, isLast = false) => (
    <Box component="div" sx={{ pl: 2.5 }}>
      <Box component="span" sx={{ color: key }}>
        {k}
      </Box>
      <Box component="span" sx={{ color: dim }}>
        :{' '}
      </Box>
      <Box component="span" sx={{ color: str }}>
        {`'${v}'`}
      </Box>
      {!isLast && (
        <Box component="span" sx={{ color: dim }}>
          ,
        </Box>
      )}
    </Box>
  );

  return (
    <Box
      component={motion.div}
      animate={reduced ? undefined : { y: [0, -12, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      sx={{ position: 'relative' }}
    >
      {/* glow */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: -24,
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.55,
          background: `radial-gradient(circle, ${alpha(theme.palette.primary.main, 0.5)}, transparent 70%)`,
          zIndex: 0,
        }}
      />

      <Card
        sx={{
          position: 'relative',
          zIndex: 1,
          borderRadius: '22px',
          overflow: 'hidden',
          p: 0,
        }}
      >
        {/* title bar */}
        <Box
          sx={{
            px: 2,
            py: 1.4,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            borderBottom: `1px solid ${theme.palette.divider}`,
            bgcolor: alpha(theme.palette.primary.main, 0.06),
          }}
        >
          {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
            <Box key={c} sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: c }} />
          ))}
          <Typography
            sx={{ ml: 1, fontSize: 12.5, color: 'text.secondary', fontFamily: 'monospace' }}
          >
            developer.js
          </Typography>
        </Box>

        {/* code */}
        <Box
          sx={{
            p: { xs: 2.2, md: 2.8 },
            fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
            fontSize: { xs: 12.5, md: 13.5 },
            lineHeight: 2,
          }}
        >
          <Box>
            {CODE_LINES.map((seg, i) => (
              <Box
                key={i}
                component="span"
                sx={{
                  color:
                    seg.c === 'kw'
                      ? kw
                      : seg.c === 'var'
                        ? theme.palette.text.primary
                        : dim,
                }}
              >
                {seg.t}
              </Box>
            ))}
          </Box>
          {line('role', 'Full Stack Developer')}
          {line('focus', 'React.js · Material UI')}
          {line('backend', 'Django REST · Spring Boot')}
          {line('database', 'PostgreSQL')}
          {line('experience', '4+ years')}
          {line('openTo', 'Relocation across India', true)}
          <Box sx={{ color: dim }}>{'};'}</Box>
        </Box>

        <Divider />

        {/* footer badges */}
        <Box sx={{ p: 2, display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
          {TECH_ORBIT.map((t) => (
            <Chip
              key={t}
              label={t}
              size="small"
              sx={{
                fontSize: 11.5,
                height: 24,
                bgcolor: alpha(theme.palette.secondary.main, 0.12),
                color: 'secondary.main',
                border: `1px solid ${alpha(theme.palette.secondary.main, 0.26)}`,
              }}
            />
          ))}
        </Box>
      </Card>
    </Box>
  );
}

export default function Hero() {
  const theme = useTheme();
  const reduced = useReducedMotion();

  const socials = [
    { title: 'GitHub', icon: <GitHubIcon />, href: profile.github },
    { title: 'LinkedIn', icon: <LinkedInIcon />, href: profile.linkedin },
    { title: profile.email, icon: <EmailRoundedIcon />, href: `mailto:${profile.email}` },
    { title: profile.phone, icon: <PhoneRoundedIcon />, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ];

  return (
    <Section
      id="home"
      sx={{
        minHeight: { md: '100vh' },
        // svh keeps the hero from jumping as mobile browser chrome hides/shows.
        '@supports (min-height: 100svh)': { minHeight: { md: '100svh' } },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 12, sm: 13, md: 14 },
        pb: { xs: 7, md: 10 },
      }}
    >
      <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Reveal direction="right" duration={0.7}>
            <Chip
              size="small"
              label="Available for new opportunities"
              icon={
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'success.main',
                    ml: '10px !important',
                    animation: reduced ? 'none' : 'pulse-dot 1.8s ease-in-out infinite',
                    '@keyframes pulse-dot': {
                      '0%,100%': { boxShadow: `0 0 0 0 ${alpha(theme.palette.success.main, 0.6)}` },
                      '70%': { boxShadow: `0 0 0 8px ${alpha(theme.palette.success.main, 0)}` },
                    },
                  }}
                />
              }
              sx={{
                mb: 2.5,
                fontWeight: 600,
                fontSize: 12.5,
                color: 'success.main',
                bgcolor: alpha(theme.palette.success.main, 0.12),
                border: `1px solid ${alpha(theme.palette.success.main, 0.3)}`,
              }}
            />
          </Reveal>

          <Reveal direction="right" delay={0.06}>
            <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 500, mb: 1 }}>
              Hi, I&apos;m
            </Typography>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: 34, sm: 50, md: 58, lg: 72 },
                mb: 1,
                background: `linear-gradient(100deg, ${theme.palette.text.primary} 20%, ${theme.palette.primary.main} 60%, ${theme.palette.secondary.main} 95%)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {profile.name}
            </Typography>
          </Reveal>

          <Reveal direction="right" delay={0.18}>
            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: 18, sm: 24, md: 28, lg: 31 },
                color: 'text.primary',
                minHeight: { xs: 34, md: 48 },
                mb: 2.5,
              }}
            >
              <Typewriter words={profile.roles} />
            </Typography>
          </Reveal>

          <Reveal direction="right" delay={0.24}>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ fontSize: { xs: 15.5, md: 17.5 }, maxWidth: 620, mb: 3 }}
            >
              {profile.tagline} Four years across ERP, e-commerce and mission-critical systems —
              React on the front, Django and Spring Boot behind it.
            </Typography>
          </Reveal>

          <Reveal direction="right" delay={0.3}>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mb: 3.5, flexWrap: 'wrap', rowGap: 1, alignItems: 'center' }}
            >
              <Chip
                icon={<PlaceRoundedIcon sx={{ fontSize: 17 }} />}
                label={profile.location}
                size="small"
                variant="outlined"
              />
              <Chip label={profile.relocation} size="small" variant="outlined" />
            </Stack>
          </Reveal>

          <Reveal direction="right" delay={0.36}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ flexWrap: 'wrap', rowGap: 1.5, alignItems: { xs: 'stretch', sm: 'center' } }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() =>
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                View My Work
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<DownloadRoundedIcon />}
                href={profile.resumeUrl}
                download
              >
                Download Resume
              </Button>
            </Stack>
          </Reveal>

          <Reveal direction="right" delay={0.42}>
            <Stack direction="row" spacing={1} sx={{ mt: 3.5 }}>
              {socials.map((s) => (
                <Tooltip key={s.title} title={s.title} arrow>
                  <IconButton
                    component="a"
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.title}
                    sx={{
                      border: `1px solid ${theme.palette.divider}`,
                      transition: 'all .25s cubic-bezier(.2,.8,.2,1)',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        color: 'primary.main',
                        borderColor: alpha(theme.palette.primary.main, 0.5),
                        boxShadow: `0 10px 22px ${alpha(theme.palette.primary.main, 0.26)}`,
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Reveal>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Reveal direction="left" delay={0.2} duration={0.8}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                sx={{
                  position: 'absolute',
                  top: { xs: -20, md: -26 },
                  left: { xs: 0, md: -14 },
                  zIndex: 2,
                  width: { xs: 52, md: 64 },
                  height: { xs: 52, md: 64 },
                  fontSize: { xs: 18, md: 22 },
                  fontWeight: 800,
                  border: `3px solid ${theme.palette.background.default}`,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  boxShadow: `0 12px 30px ${alpha(theme.palette.primary.main, 0.4)}`,
                }}
              >
                {profile.avatarInitials}
              </Avatar>
              <CodeCard />
            </Box>
          </Reveal>
        </Grid>

        {/* stats strip */}
        <Grid size={12}>
          <Reveal delay={0.1}>
            <Card
              sx={{
                mt: { xs: 3, md: 6 },
                p: { xs: 2.5, md: 3.5 },
                borderRadius: '22px',
              }}
            >
              <Grid container spacing={2}>
                {stats.map((s, i) => (
                  <Grid key={s.label} size={{ xs: 6, md: 3 }}>
                    <Box
                      sx={{
                        textAlign: 'center',
                        py: { xs: 1, md: 0.5 },
                        borderRight: {
                          md: i < stats.length - 1 ? `1px solid ${theme.palette.divider}` : 'none',
                        },
                      }}
                    >
                      <Typography
                        variant="h3"
                        sx={{
                          fontSize: { xs: 30, md: 40 },
                          background: `linear-gradient(120deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                      >
                        <CountUp value={s.value} suffix={s.suffix} />
                      </Typography>
                      <Typography
                        sx={{
                          mt: 0.5,
                          fontSize: { xs: 12, md: 13 },
                          color: 'text.secondary',
                          letterSpacing: '.02em',
                        }}
                      >
                        {s.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </Reveal>
        </Grid>
      </Grid>

      {/* scroll cue */}
      <Box
        aria-hidden
        component={motion.div}
        animate={reduced ? undefined : { y: [0, 9, 0], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          bottom: 18,
          left: '50%',
          transform: 'translateX(-50%)',
          flexDirection: 'column',
          alignItems: 'center',
          color: 'text.secondary',
        }}
      >
        <Typography sx={{ fontSize: 11, letterSpacing: '.18em', textTransform: 'uppercase' }}>
          Scroll
        </Typography>
        <KeyboardArrowDownRoundedIcon fontSize="small" />
      </Box>
    </Section>
  );
}
