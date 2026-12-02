import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { alpha, useTheme } from '@mui/material/styles';

import DesignServicesRoundedIcon from '@mui/icons-material/DesignServicesRounded';
import ApiRoundedIcon from '@mui/icons-material/ApiRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/common/Reveal';
import { profile, coreCompetencies } from '../data/portfolio';

const PILLARS = [
  {
    icon: <DesignServicesRoundedIcon />,
    title: 'Frontend Architecture',
    text: 'Reusable React component libraries with Material UI and Tailwind, so create and update screens stop repeating themselves.',
  },
  {
    icon: <ApiRoundedIcon />,
    title: 'API & Integration',
    text: 'Django REST and Spring Boot endpoints with real validation, structured errors and contracts the UI can trust.',
  },
  {
    icon: <StorageRoundedIcon />,
    title: 'Data-Heavy Screens',
    text: 'Paginated grids, multi-criteria filters and PostgreSQL joins tuned for the volumes back-office teams actually hit.',
  },
  {
    icon: <SpeedRoundedIcon />,
    title: 'Performance & Polish',
    text: 'Lazy loading, code splitting, memoization and honest loading, empty and error states on every screen.',
  },
];

export default function About() {
  const theme = useTheme();

  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About me"
        title="A frontend developer who"
        accent="finishes the backend too"
        subtitle="Four years of shipping enterprise modules end to end — from the API contract to the production support ticket."
      />

      <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
        <Grid size={{ xs: 12, md: 6 }}>
          <Reveal direction="right">
            <Card sx={{ height: '100%', borderRadius: '22px' }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h5" sx={{ mb: 2 }}>
                  Professional Summary
                </Typography>
                {profile.summary.map((para, i) => (
                  <Typography
                    key={i}
                    variant="body1"
                    color="text.secondary"
                    sx={{ mb: i === profile.summary.length - 1 ? 0 : 2, fontSize: 15.5 }}
                  >
                    {para}
                  </Typography>
                ))}

                <Box sx={{ mt: 3.5 }}>
                  <Typography
                    sx={{
                      fontSize: 11.5,
                      letterSpacing: '.12em',
                      textTransform: 'uppercase',
                      color: 'text.secondary',
                      mb: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    Core competencies
                  </Typography>
                  <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.9 }}>
                    {coreCompetencies.map((c) => (
                      <Chip
                        key={c}
                        label={c}
                        size="small"
                        sx={{
                          bgcolor: alpha(theme.palette.primary.main, 0.09),
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                          fontSize: 12.5,
                          transition: 'all .2s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            bgcolor: alpha(theme.palette.primary.main, 0.18),
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Reveal>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <RevealGroup stagger={0.09}>
            <Grid container spacing={{ xs: 2, md: 2.5 }}>
              {PILLARS.map((p) => (
                <Grid key={p.title} size={{ xs: 12, sm: 6 }}>
                  <RevealItem sx={{ height: '100%' }}>
                    <Card
                      sx={{
                        height: '100%',
                        borderRadius: '20px',
                        transition: 'transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s ease',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          boxShadow: `0 22px 44px ${alpha(theme.palette.primary.main, 0.2)}`,
                          borderColor: alpha(theme.palette.primary.main, 0.4),
                        },
                      }}
                    >
                      <CardContent sx={{ p: 2.75 }}>
                        <Box
                          sx={{
                            width: 46,
                            height: 46,
                            borderRadius: '14px',
                            display: 'grid',
                            placeItems: 'center',
                            mb: 1.75,
                            color: 'primary.main',
                            bgcolor: alpha(theme.palette.primary.main, 0.12),
                            border: `1px solid ${alpha(theme.palette.primary.main, 0.24)}`,
                          }}
                        >
                          {p.icon}
                        </Box>
                        <Typography variant="h6" sx={{ fontSize: 17, mb: 0.85 }}>
                          {p.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14 }}>
                          {p.text}
                        </Typography>
                      </CardContent>
                    </Card>
                  </RevealItem>
                </Grid>
              ))}
            </Grid>
          </RevealGroup>
        </Grid>
      </Grid>
    </Section>
  );
}
