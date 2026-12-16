import React from 'react';
import { Box, Container, Link, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', paddingY: 3 }}>
      <Container
        maxWidth="md"
        sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Matt Burns
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <Link href="https://github.com/mburns7211" color="inherit" target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
          {' · '}
          <Link href="mailto:mburns7211@gmail.com" color="inherit">Email</Link>
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
