import React from 'react';
import { Box, Typography } from '@mui/material';

// Consistent title block used at the top of every page.
const PageHeader = ({ eyebrow, title, subtitle, action }) => (
  <Box
    sx={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 2,
      marginBottom: 4,
    }}
  >
    <Box>
      {eyebrow && (
        <Typography variant="overline" color="primary">{eyebrow}</Typography>
      )}
      <Typography variant="h2" component="h1">{title}</Typography>
      {subtitle && (
        <Typography variant="body1" color="text.secondary" sx={{ marginTop: 1, maxWidth: 640 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
    {action}
  </Box>
);

export default PageHeader;
