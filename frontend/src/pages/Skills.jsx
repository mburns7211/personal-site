import { Typography, Box, Card, CardContent, Chip } from '@mui/material';
import PageHeader from '../components/PageHeader';
import { languages, skillAreas } from '../data/skills';

const Skills = () => {
  return (
    <Box>
      <PageHeader
        eyebrow="Skills"
        title="What I work with"
        subtitle="The areas I build in, the tools I use for each, and an example of the work."
      />

      <Card sx={{ marginBottom: 2 }}>
        <CardContent
          sx={{
            padding: 3,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="overline" color="primary" sx={{ lineHeight: 1 }}>
            Languages
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {languages.map((language) => (
              <Chip key={language} label={language} color="primary" variant="outlined" />
            ))}
          </Box>
        </CardContent>
      </Card>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 }}>
        {skillAreas.map((area) => (
          <Card key={area.title} sx={{ display: 'flex' }}>
            <CardContent sx={{ padding: 3, display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%' }}>
              <Typography variant="h4" component="h2">{area.title}</Typography>
              <Typography variant="body2" color="text.secondary">{area.summary}</Typography>
              <Box
                sx={{
                  borderLeft: 3,
                  borderColor: 'primary.main',
                  paddingLeft: 1.5,
                  paddingY: 0.25,
                }}
              >
                <Typography variant="body2">{area.example}</Typography>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, marginTop: 'auto', paddingTop: 1 }}>
                {area.tools.map((tool) => (
                  <Chip key={tool} label={tool} size="small" />
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Skills;
