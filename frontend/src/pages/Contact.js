import React from 'react';
import { Typography, Box, Button, Card, CardContent } from '@mui/material';
import PageHeader from '../components/PageHeader';

const EMAIL = 'mburns7211@gmail.com';

const Contact = () => {
  return (
    <Box>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        subtitle="The best way to reach me is by email."
      />
      <Card>
        <CardContent
          sx={{
            padding: { xs: 3, md: 4 },
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">Email</Typography>
            <Typography variant="h3" component="p">{EMAIL}</Typography>
          </Box>
          <Button variant="contained" href={`mailto:${EMAIL}`}>Send an email</Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Contact;
