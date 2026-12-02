import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { useReducedMotion } from 'framer-motion';

const TYPE_MS = 72;
const DELETE_MS = 34;
const HOLD_MS = 1500;

/** Cycles through `words`, typing and deleting one character at a time. */
export default function Typewriter({ words = [], sx }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || words.length === 0) return undefined;

    const full = words[index % words.length];

    if (!deleting && text === full) {
      const hold = setTimeout(() => setDeleting(true), HOLD_MS);
      return () => clearTimeout(hold);
    }

    if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return undefined;
    }

    const timer = setTimeout(
      () => {
        setText((curr) =>
          deleting ? full.slice(0, curr.length - 1) : full.slice(0, curr.length + 1),
        );
      },
      deleting ? DELETE_MS : TYPE_MS,
    );

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduced]);

  if (reduced) {
    return (
      <Box component="span" sx={sx}>
        {words[0]}
      </Box>
    );
  }

  return (
    <Box component="span" sx={sx}>
      {text}
      <Box
        component="span"
        aria-hidden
        sx={{
          display: 'inline-block',
          width: '3px',
          height: '1em',
          ml: '4px',
          verticalAlign: '-0.12em',
          borderRadius: 1,
          bgcolor: 'secondary.main',
          animation: 'caret-blink 1s steps(2, start) infinite',
          '@keyframes caret-blink': { '50%': { opacity: 0 } },
        }}
      />
    </Box>
  );
}
