import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

/** A full-width page section with a consistent vertical rhythm and anchor id. */
export default function Section({ id, children, sx, maxWidth = 'lg', dense = false, ...rest }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        position: 'relative',
        scrollMarginTop: { xs: 72, md: 84 },
        py: dense ? { xs: 6, md: 8 } : { xs: 9, md: 14 },
        ...sx,
      }}
      {...rest}
    >
      <Container maxWidth={maxWidth} sx={{ position: 'relative', zIndex: 1 }}>
        {children}
      </Container>
    </Box>
  );
}
