import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import { alpha, useTheme } from '@mui/material/styles';

import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';

import { navLinks, profile } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const theme = useTheme();

  const socials = [
    { title: 'GitHub', icon: <GitHubIcon fontSize="small" />, href: profile.github },
    { title: 'LinkedIn', icon: <LinkedInIcon fontSize="small" />, href: profile.linkedin },
    { title: 'Email', icon: <EmailRoundedIcon fontSize="small" />, href: `mailto:${profile.email}` },
  ];

  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        zIndex: 1,
        mt: { xs: 4, md: 6 },
        pt: { xs: 5, md: 7 },
        // Clear the Android gesture bar / iPhone home indicator.
        pb: {
          xs: 'calc(28px + env(safe-area-inset-bottom))',
          md: 'calc(32px + env(safe-area-inset-bottom))',
        },
        borderTop: `1px solid ${theme.palette.divider}`,
        bgcolor: alpha(theme.palette.background.paper, 0.55),
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 3.5, md: 2 }}
          sx={{ justifyContent: 'space-between', alignItems: { md: 'flex-start' } }}
        >
          <Box sx={{ maxWidth: 380 }}>
            <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1.5 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '12px',
                  fontWeight: 800,
                  fontSize: 13.5,
                  color: '#fff',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                }}
              >
                {profile.avatarInitials}
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: 16.5 }}>{profile.name}</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14.2 }}>
              {profile.title} · React.js, Django REST and PostgreSQL. Building enterprise web
              applications that hold up in production.
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 11,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: 'text.secondary',
                fontWeight: 700,
                mb: 1.5,
              }}
            >
              Explore
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 3, rowGap: 0.25 }}>
              {navLinks.map((l) => (
                <Button
                  key={l.id}
                  size="small"
                  onClick={() =>
                    document.getElementById(l.id)?.scrollIntoView({ behavior: 'smooth' })
                  }
                  sx={{
                    justifyContent: 'flex-start',
                    px: 0,
                    color: 'text.secondary',
                    fontWeight: 500,
                    '&:hover': { color: 'primary.main', bgcolor: 'transparent', transform: 'translateX(3px)' },
                  }}
                >
                  {l.label}
                </Button>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 11,
                letterSpacing: '.12em',
                textTransform: 'uppercase',
                color: 'text.secondary',
                fontWeight: 700,
                mb: 1.5,
              }}
            >
              Elsewhere
            </Typography>
            <Stack direction="row" spacing={1}>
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
                      transition: 'all .25s ease',
                      '&:hover': { color: 'primary.main', transform: 'translateY(-3px)' },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>
          </Box>
        </Stack>

        <Divider sx={{ my: { xs: 3, md: 4 } }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13.5 }}>
            © {CURRENT_YEAR} {profile.name}. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={0.65} sx={{ alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13.5 }}>
              Built with React, Material UI and
            </Typography>
            <FavoriteRoundedIcon
              sx={{
                fontSize: 15,
                color: theme.palette.error.main,
                animation: 'beat 1.6s ease-in-out infinite',
                '@keyframes beat': {
                  '0%,100%': { transform: 'scale(1)' },
                  '30%': { transform: 'scale(1.22)' },
                },
              }}
            />
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
