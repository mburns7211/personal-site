import { Typography, Box, Button, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';

const focusAreas = [
  {
    title: 'Data platforms',
    text: 'Snowflake semantic layers, BI-ready models, and multi-environment administration.',
  },
  {
    title: 'AI analytics',
    text: 'A governed AI platform: Snowflake semantic views served to Claude through a secure, role-based MCP.',
  },
  {
    title: 'Pipelines and integrations',
    text: 'Matillion ETL, Salesforce, HubSpot, and file feeds landing reliably every day.',
  },
];

const Home = () => {
  return (
    <Box>
      {/* Hero */}
      <Box sx={{ paddingTop: { xs: 2, md: 6 }, paddingBottom: { xs: 6, md: 8 } }}>
        <Typography variant="overline" color="primary">
          Data Engineer · Philadelphia, PA
        </Typography>
        <Typography variant="h1" sx={{ marginTop: 1 }}>
          Hi, I'm Matt Burns.
        </Typography>
        <Typography variant="h3" component="p" color="text.secondary" sx={{ marginTop: 2, fontWeight: 400, maxWidth: 640 }}>
          I am passionate about solving hard problems with code.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, marginTop: 4 }}>
          <Button variant="contained" size="large" component={Link} to="/projects">
            See My Projects
          </Button>
          <Button variant="outlined" size="large" component={Link} to="/resume">
            View Resume
          </Button>
        </Box>
      </Box>

      {/* About */}
      <Box component="section" sx={{ borderTop: 1, borderColor: 'divider', paddingTop: { xs: 5, md: 7 } }}>
        <Typography variant="overline" color="text.secondary">About Me</Typography>
        <Typography variant="body1" sx={{ marginTop: 1.5, fontSize: '1.0625rem' }}>
          I'm a Data Engineer at Clark Capital Management Group, an investment
          management firm, where I work on the data and software development team.
          I build the pipelines, Snowflake models, and integrations that turn
          account, holdings, and CRM data into something people across the firm
          can actually use. I'm based in Philadelphia, PA.
        </Typography>
        <Typography variant="body1" sx={{ marginTop: 2, fontSize: '1.0625rem' }}>
          Lately my work sits where data meets AI: I built a governed AI platform
          that lets people across the firm ask questions of our data in Claude and
          get answers that match the official numbers, along with automated
          briefings that land in the sales team's inbox every morning. Outside of work, this site is
          where I share personal projects and photography.
        </Typography>
      </Box>

      {/* Focus areas */}
      <Box
        component="section"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
          gap: 2,
          marginTop: { xs: 5, md: 7 },
        }}
      >
        {focusAreas.map((area) => (
          <Card key={area.title}>
            <CardContent sx={{ padding: 3 }}>
              <Typography variant="h4" component="h2">{area.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ marginTop: 1 }}>
                {area.text}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Home;
