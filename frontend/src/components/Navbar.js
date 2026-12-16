import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, IconButton, Menu, MenuItem } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/photography', label: 'Photography' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Navbar = () => {
  const [anchor, setAnchor] = useState(null);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(248, 250, 252, 0.8)',
        backdropFilter: 'saturate(180%) blur(12px)',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="md">
        <Toolbar disableGutters sx={{ minHeight: 64 }}>
          <Typography
            component={Link}
            to="/"
            variant="h3"
            sx={{ flexGrow: 1, color: 'text.primary', textDecoration: 'none', fontSize: '1.0625rem' }}
          >
            Matt Burns
          </Typography>

          <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {links.map(({ to, label }) => (
              <Button
                key={to}
                component={NavLink}
                to={to}
                end={to === '/'}
                size="small"
                sx={{
                  color: 'text.secondary',
                  paddingInline: 1.5,
                  '&:hover': { color: 'text.primary', backgroundColor: 'rgba(15, 23, 42, 0.04)' },
                  '&.active': { color: 'primary.main', backgroundColor: 'rgba(29, 78, 216, 0.08)' },
                }}
              >
                {label}
              </Button>
            ))}
          </Box>

          <IconButton
            aria-label="Open navigation menu"
            onClick={(e) => setAnchor(e.currentTarget)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
            {links.map(({ to, label }) => (
              <MenuItem key={to} component={NavLink} to={to} end={to === '/'} onClick={() => setAnchor(null)}>
                {label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
