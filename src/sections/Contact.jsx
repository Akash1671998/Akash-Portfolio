import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Divider from '@mui/material/Divider';
import { alpha, useTheme } from '@mui/material/styles';

import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';

import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import Reveal from '../components/common/Reveal';
import { profile } from '../data/portfolio';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const theme = useTheme();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ open: false, severity: 'success', text: '' });

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell me your name';
    if (!form.email.trim()) next.email = 'An email address is required';
    else if (!EMAIL_RE.test(form.email.trim())) next.email = 'That does not look like a valid email';
    if (!form.message.trim()) next.message = 'Add a short message';
    else if (form.message.trim().length < 12) next.message = 'A little more detail, please';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setToast({ open: true, severity: 'error', text: 'Please fix the highlighted fields.' });
      return;
    }

    const subject = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Reset the form once the message has been handed off to the mail app.
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});

    setToast({
      open: true,
      severity: 'success',
      text: 'Opening your mail app with the message ready to send.',
    });
  };

  const copy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ open: true, severity: 'success', text: `${label} copied to clipboard` });
    } catch {
      setToast({ open: true, severity: 'error', text: 'Could not copy — please select it manually' });
    }
  };

  const details = [
    {
      icon: <EmailRoundedIcon />,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true,
    },
    {
      icon: <PhoneRoundedIcon />,
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, '')}`,
      copyable: true,
    },
    {
      icon: <PlaceRoundedIcon />,
      label: 'Location',
      value: `${profile.location} · ${profile.relocation}`,
      href: null,
      copyable: false,
    },
  ];

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build"
        accent="something solid"
        subtitle="Open to full-stack and frontend roles across India. Drop a line and I'll get back within a day."
      />

      <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
        {/* left: details */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Reveal direction="right">
            <Card sx={{ height: '100%', borderRadius: '24px' }}>
              <CardContent sx={{ p: { xs: 3, md: 3.5 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h5" sx={{ mb: 1 }}>
                  Get in touch
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontSize: 14.8 }}>
                  Whether it is a role, a freelance build or a question about one of the projects —
                  the inbox is open.
                </Typography>

                <Stack spacing={1.5}>
                  {details.map((d) => (
                    <Box
                      key={d.label}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.75,
                        p: 1.75,
                        borderRadius: '16px',
                        border: `1px solid ${theme.palette.divider}`,
                        transition: 'all .25s ease',
                        '&:hover': {
                          borderColor: alpha(theme.palette.primary.main, 0.45),
                          transform: 'translateX(4px)',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          flexShrink: 0,
                          borderRadius: '12px',
                          display: 'grid',
                          placeItems: 'center',
                          color: 'primary.main',
                          bgcolor: alpha(theme.palette.primary.main, 0.12),
                        }}
                      >
                        {d.icon}
                      </Box>
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          sx={{
                            fontSize: 11,
                            letterSpacing: '.1em',
                            textTransform: 'uppercase',
                            color: 'text.secondary',
                            fontWeight: 600,
                          }}
                        >
                          {d.label}
                        </Typography>
                        {d.href ? (
                          <Typography
                            component="a"
                            href={d.href}
                            sx={{
                              fontSize: 14.5,
                              fontWeight: 500,
                              color: 'text.primary',
                              textDecoration: 'none',
                              wordBreak: 'break-word',
                              '&:hover': { color: 'primary.main' },
                            }}
                          >
                            {d.value}
                          </Typography>
                        ) : (
                          <Typography sx={{ fontSize: 14.5, fontWeight: 500 }}>{d.value}</Typography>
                        )}
                      </Box>
                      {d.copyable && (
                        <Tooltip title={`Copy ${d.label.toLowerCase()}`} arrow>
                          <IconButton size="small" onClick={() => copy(d.value, d.label)}>
                            <ContentCopyRoundedIcon sx={{ fontSize: 17 }} />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  ))}
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Stack direction="row" spacing={1.25} sx={{ mb: 2.5 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<LinkedInIcon />}
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<GitHubIcon />}
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Button>
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<DownloadRoundedIcon />}
                  href={profile.resumeUrl}
                  download
                  sx={{ mt: 'auto' }}
                >
                  Download Resume
                </Button>
              </CardContent>
            </Card>
          </Reveal>
        </Grid>

        {/* right: form */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Reveal direction="left" delay={0.08}>
            <Card sx={{ height: '100%', borderRadius: '24px' }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Typography variant="h5" sx={{ mb: 1 }}>
                  Send a message
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, fontSize: 14.8 }}>
                  This opens your own mail app with everything pre-filled — nothing is stored here.
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2.25}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Your name"
                        value={form.name}
                        onChange={update('name')}
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        type="email"
                        label="Email address"
                        value={form.email}
                        onChange={update('email')}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                      />
                    </Grid>
                    <Grid size={12}>
                      <TextField
                        fullWidth
                        label="Subject (optional)"
                        value={form.subject}
                        onChange={update('subject')}
                      />
                    </Grid>
                    <Grid size={12}>
                      <TextField
                        fullWidth
                        multiline
                        minRows={5}
                        label="Message"
                        value={form.message}
                        onChange={update('message')}
                        error={Boolean(errors.message)}
                        helperText={errors.message || `${form.message.length} characters`}
                      />
                    </Grid>
                    <Grid size={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<SendRoundedIcon />}
                      >
                        Send Message
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Reveal>
        </Grid>
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ borderRadius: 3 }}
        >
          {toast.text}
        </Alert>
      </Snackbar>
    </Section>
  );
}
