import { useEffect, useMemo, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import useMediaQuery from '@mui/material/useMediaQuery';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { alpha, useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';

import { navLinks, profile } from '../data/portfolio';
import useActiveSection from '../hooks/useActiveSection';
import { useColorMode } from '../context/ColorModeContext';

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Navbar() {
  const theme = useTheme();
  // Seven inline links + logo + resume button need ~1080px; below that we use the drawer
  // so nothing ever overflows on tablets or small laptops.
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const { mode, toggleMode } = useColorMode();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const ids = useMemo(() => navLinks.map((l) => l.id), []);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    // let the drawer close first so the scroll lands accurately
    setTimeout(() => scrollToSection(id), isMobile ? 180 : 0);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: 0,
          bgcolor: scrolled
            ? alpha(theme.palette.background.default, mode === 'dark' ? 0.72 : 0.78)
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(160%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(160%)' : 'none',
          pt: 'env(safe-area-inset-top)',
          borderBottom: `1px solid ${scrolled ? theme.palette.divider : 'transparent'}`,
          color: 'text.primary',
          transition: 'background-color .35s ease, border-color .35s ease, backdrop-filter .35s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 62, sm: 66, lg: 74 }, gap: 1 }}>
            {/* logo */}
            <Box
              component={motion.button}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => go('home')}
              aria-label="Go to top"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
                border: 0,
                background: 'none',
                cursor: 'pointer',
                p: 0,
                color: 'inherit',
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '13px',
                  fontWeight: 800,
                  fontSize: 14,
                  letterSpacing: '.02em',
                  color: '#fff',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
                }}
              >
                {profile.avatarInitials}
              </Box>
              <Box sx={{ textAlign: 'left', display: { xs: 'none', sm: 'block' } }}>
                <Typography sx={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.15 }}>
                  {profile.name}
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: 'text.secondary', letterSpacing: '.04em' }}>
                  {profile.title}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ flexGrow: 1 }} />

            {/* desktop links */}
            {!isMobile && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                {navLinks.map((link) => {
                  const isActive = active === link.id;
                  return (
                    <Button
                      key={link.id}
                      onClick={() => go(link.id)}
                      disableRipple
                      sx={{
                        position: 'relative',
                        px: 1.6,
                        py: 0.9,
                        fontSize: 14.5,
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? 'text.primary' : 'text.secondary',
                        '&:hover': { color: 'text.primary', transform: 'none', bgcolor: 'transparent' },
                      }}
                    >
                      {link.label}
                      {isActive && (
                        <Box
                          component={motion.span}
                          layoutId="nav-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          sx={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: 999,
                            zIndex: -1,
                            bgcolor: alpha(theme.palette.primary.main, mode === 'dark' ? 0.18 : 0.11),
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.28)}`,
                          }}
                        />
                      )}
                    </Button>
                  );
                })}
              </Box>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, ml: { md: 1.5 } }}>
              <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} arrow>
                <IconButton
                  onClick={toggleMode}
                  aria-label="Toggle colour mode"
                  sx={{
                    border: `1px solid ${theme.palette.divider}`,
                    transition: 'transform .3s ease',
                    '&:hover': { transform: 'rotate(18deg)' },
                  }}
                >
                  {mode === 'dark' ? (
                    <LightModeRoundedIcon fontSize="small" />
                  ) : (
                    <DarkModeRoundedIcon fontSize="small" />
                  )}
                </IconButton>
              </Tooltip>

              {!isMobile && (
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<DownloadRoundedIcon />}
                  href={profile.resumeUrl}
                  download
                  sx={{ ml: 0.5 }}
                >
                  Resume
                </Button>
              )}

              {isMobile && (
                <IconButton
                  onClick={() => setOpen(true)}
                  aria-label="Open navigation"
                  sx={{ border: `1px solid ${theme.palette.divider}` }}
                >
                  <MenuRoundedIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* mobile drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 288,
              bgcolor: alpha(theme.palette.background.paper, 0.96),
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              pt: 'env(safe-area-inset-top)',
              pb: 'env(safe-area-inset-bottom)',
              backgroundImage: 'none',
            },
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography sx={{ fontWeight: 700 }}>Navigate</Typography>
          <IconButton onClick={() => setOpen(false)} aria-label="Close navigation">
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1, py: 1.5 }}>
          {navLinks.map((link, i) => (
            <ListItemButton
              key={link.id}
              onClick={() => go(link.id)}
              selected={active === link.id}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                '&.Mui-selected': {
                  bgcolor: alpha(theme.palette.primary.main, 0.14),
                  '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.2) },
                },
              }}
            >
              <Typography
                sx={{ width: 26, color: 'text.secondary', fontSize: 12.5, fontFamily: 'monospace' }}
              >
                {String(i + 1).padStart(2, '0')}
              </Typography>
              <ListItemText
                primary={link.label}
                slotProps={{ primary: { sx: { fontWeight: active === link.id ? 700 : 500 } } }}
              />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ px: 2, pb: 2, mt: 'auto' }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<DownloadRoundedIcon />}
            href={profile.resumeUrl}
            download
          >
            Download Resume
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
