import { useEffect, useState } from 'react';
import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import Zoom from '@mui/material/Zoom';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Zoom in={show}>
      <Tooltip title="Back to top" placement="left" arrow>
        <Fab
          color="primary"
          size="medium"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={(t) => ({
            position: 'fixed',
            right: 'calc(16px + env(safe-area-inset-right))',
            bottom: 'calc(16px + env(safe-area-inset-bottom))',
            [t.breakpoints.up('md')]: {
              right: 'calc(28px + env(safe-area-inset-right))',
              bottom: 'calc(28px + env(safe-area-inset-bottom))',
            },
            zIndex: t.zIndex.appBar + 1,
            background: `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            '&:hover': { transform: 'translateY(-3px) scale(1.04)' },
            transition: 'transform .25s cubic-bezier(.2,.8,.2,1)',
          })}
        >
          <KeyboardArrowUpRoundedIcon />
        </Fab>
      </Tooltip>
    </Zoom>
  );
}
