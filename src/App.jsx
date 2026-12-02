import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { AnimatePresence, motion } from 'framer-motion';

import { buildTheme } from './theme';
import { ColorModeContext } from './context/ColorModeContext';

import AuroraBackground from './components/common/AuroraBackground';
import ScrollProgress from './components/common/ScrollProgress';
import BackToTop from './components/common/BackToTop';
import Navbar from './components/Navbar';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

/** The site always opens in light mode; the navbar toggle switches it for the session. */
const DEFAULT_MODE = 'light';

function Preloader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <Box
          component={motion.div}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          sx={(t) => ({
            position: 'fixed',
            inset: 0,
            zIndex: t.zIndex.modal + 10,
            display: 'grid',
            placeItems: 'center',
            bgcolor: 'background.default',
          })}
        >
          <Box
            component={motion.div}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            sx={(t) => ({
              width: 64,
              height: 64,
              borderRadius: '20px',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              fontSize: 22,
              color: '#fff',
              background: `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
              boxShadow: `0 16px 40px ${t.palette.primary.main}55`,
            })}
          >
            AV
          </Box>
        </Box>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [mode, setMode] = useState(DEFAULT_MODE);
  const [loading, setLoading] = useState(true);

  const theme = useMemo(() => buildTheme(mode), [mode]);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleMode: () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  );

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Preloader show={loading} />
        <ScrollProgress />
        <AuroraBackground />

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Navbar />
          <Box component="main">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <Contact />
          </Box>
          <Footer />
          <BackToTop />
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
