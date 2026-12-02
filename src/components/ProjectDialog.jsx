import { forwardRef } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Slide from '@mui/material/Slide';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, useTheme } from '@mui/material/styles';

import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';

import { RevealGroup, RevealItem } from './common/Reveal';
import ProjectIcon from './ProjectIcon';

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function ProjectDialog({ project, open, onClose, onContact }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  if (!project) return null;

  const [from, to] = project.accent;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="md"
      fullWidth
      scroll="paper"
      slots={{ transition: Transition }}
      aria-labelledby="project-dialog-title"
    >
      {/* gradient header */}
      <Box
        sx={{
          position: 'relative',
          px: { xs: 2.5, md: 4 },
          // On a full-screen phone dialog, clear the notch / status bar.
          pt: {
            xs: fullScreen ? 'calc(24px + env(safe-area-inset-top))' : '24px',
            md: '32px',
          },
          pb: { xs: 2.5, md: 3 },
          background: `linear-gradient(130deg, ${alpha(from, 0.22)}, ${alpha(to, 0.14)})`,
          borderBottom: `1px solid ${theme.palette.divider}`,
          overflow: 'hidden',
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: -70,
            right: -50,
            width: 220,
            height: 220,
            borderRadius: '50%',
            filter: 'blur(50px)',
            background: `radial-gradient(circle, ${alpha(to, 0.5)}, transparent 70%)`,
          }}
        />

        <IconButton
          onClick={onClose}
          aria-label="Close"
          sx={{
            position: 'absolute',
            top: fullScreen ? 'calc(12px + env(safe-area-inset-top))' : 12,
            right: 12,
            bgcolor: alpha(theme.palette.background.paper, 0.7),
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            '&:hover': { bgcolor: theme.palette.background.paper },
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>

        <Stack direction="row" spacing={2} sx={{ alignItems: 'center', position: 'relative' }}>
          <Box
            sx={{
              width: 58,
              height: 58,
              flexShrink: 0,
              borderRadius: '18px',
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
              background: `linear-gradient(135deg, ${from}, ${to})`,
              boxShadow: `0 12px 28px ${alpha(from, 0.42)}`,
            }}
          >
            <ProjectIcon name={project.icon} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography id="project-dialog-title" variant="h4" sx={{ fontSize: { xs: 23, md: 30 } }}>
              {project.name}
            </Typography>
            <Typography sx={{ fontSize: { xs: 14, md: 15.5 }, color: 'text.secondary', mt: 0.3 }}>
              {project.subtitle}
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction="row"
          sx={{ flexWrap: 'wrap', gap: 0.85, mt: 2.25, position: 'relative' }}
        >
          <Chip
            size="small"
            icon={<BusinessRoundedIcon sx={{ fontSize: 15 }} />}
            label={project.company}
            sx={{ bgcolor: alpha(theme.palette.background.paper, 0.75), fontSize: 12.5 }}
          />
          <Chip
            size="small"
            icon={<CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />}
            label={project.period}
            sx={{ bgcolor: alpha(theme.palette.background.paper, 0.75), fontSize: 12.5 }}
          />
          <Chip
            size="small"
            label={project.category}
            sx={{ bgcolor: alpha(from, 0.22), color: 'text.primary', fontSize: 12.5, fontWeight: 600 }}
          />
        </Stack>
      </Box>

      <DialogContent sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 3, md: 3.5 } }}>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: 15.5, mb: 3 }}>
          {project.blurb}
        </Typography>

        {/* tech */}
        <Typography
          sx={{
            fontSize: 11.5,
            letterSpacing: '.12em',
            textTransform: 'uppercase',
            color: 'text.secondary',
            fontWeight: 700,
            mb: 1.25,
          }}
        >
          Tech stack
        </Typography>
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.8, mb: 3.5 }}>
          {project.tech.map((t) => (
            <Chip
              key={t}
              label={t}
              size="small"
              variant="outlined"
              sx={{ fontSize: 12.5, borderColor: alpha(from, 0.45), color: 'text.primary' }}
            />
          ))}
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* features */}
        <Typography
          sx={{
            fontSize: 11.5,
            letterSpacing: '.12em',
            textTransform: 'uppercase',
            color: 'text.secondary',
            fontWeight: 700,
            mb: 2,
          }}
        >
          Features &amp; modules I worked on
        </Typography>

        <RevealGroup stagger={0.06}>
          <Grid container spacing={{ xs: 2, md: 2.5 }}>
            {project.featureGroups.map((g) => (
              <Grid key={g.title} size={{ xs: 12, sm: 6 }}>
                <RevealItem sx={{ height: '100%' }}>
                  <Box
                    sx={{
                      height: '100%',
                      p: 2.25,
                      borderRadius: '18px',
                      border: `1px solid ${theme.palette.divider}`,
                      bgcolor: alpha(from, theme.palette.mode === 'dark' ? 0.07 : 0.045),
                      transition: 'border-color .25s ease, transform .25s ease',
                      '&:hover': {
                        borderColor: alpha(from, 0.45),
                        transform: 'translateY(-3px)',
                      },
                    }}
                  >
                    <Typography sx={{ fontWeight: 700, fontSize: 15, mb: 1.4 }}>
                      {g.title}
                    </Typography>
                    {g.items.map((item) => (
                      <Box key={item} sx={{ display: 'flex', gap: 1.1, mb: 1 }}>
                        <CheckRoundedIcon sx={{ fontSize: 16, mt: '3px', color: from, flexShrink: 0 }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13.8 }}>
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </RevealItem>
              </Grid>
            ))}
          </Grid>
        </RevealGroup>

        {/* impact */}
        <Box
          sx={{
            mt: 3.5,
            p: 2.5,
            borderRadius: '18px',
            border: `1px dashed ${alpha(to, 0.45)}`,
            bgcolor: alpha(to, theme.palette.mode === 'dark' ? 0.08 : 0.05),
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1.5 }}>
            <BoltRoundedIcon sx={{ fontSize: 19, color: to }} />
            <Typography sx={{ fontWeight: 700, fontSize: 15 }}>Impact</Typography>
          </Stack>
          {project.impact.map((item) => (
            <Typography
              key={item}
              variant="body2"
              color="text.secondary"
              sx={{ fontSize: 14, mb: 0.85, pl: 0.5 }}
            >
              — {item}
            </Typography>
          ))}
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: { xs: 2.5, md: 4 },
          pt: 2.25,
          pb: fullScreen ? 'calc(18px + env(safe-area-inset-bottom))' : 2.25,
          borderTop: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Button onClick={onClose} color="inherit">
          Close
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            onClose();
            onContact?.();
          }}
        >
          Talk about this project
        </Button>
      </DialogActions>
    </Dialog>
  );
}
