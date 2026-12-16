import React from 'react';
import { Typography, Box, Card, CardActionArea, CardContent } from '@mui/material';
import PageHeader from '../components/PageHeader';

const projects = [
  {
    title: 'Algorithmic Trading',
    description: 'Learning from Python for Algorithmic Trading by O\'Reilly',
    link: 'https://github.com/mburns7211/pyalgo'
  },
  {
    title: 'Personal Site',
    description: 'Source code for this site',
    link: 'https://github.com/mburns7211/personal-site'
  },
  {
    title: 'Watermark Python Library',
    description: 'A simple Python package for adding watermarks to an image. Available on PyPI as multiwatermark',
    link: 'https://github.com/mburns7211/multiwatermark'
  }
];

const Projects = () => {
  return (
    <Box>
      <PageHeader
        eyebrow="Projects"
        title="Personal work"
        subtitle="Side projects and experiments, with source on GitHub."
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 2 }}>
        {projects.map((project) => (
          <Card
            key={project.title}
            sx={{ '&:hover': { borderColor: 'primary.main', transform: 'translateY(-2px)' } }}
          >
            <CardActionArea
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ height: '100%', display: 'flex', alignItems: 'stretch' }}
            >
              <CardContent sx={{ padding: 3, display: 'flex', flexDirection: 'column', width: '100%' }}>
                <Typography variant="h4" component="h2">{project.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ marginTop: 1, flexGrow: 1 }}>
                  {project.description}
                </Typography>
                <Typography variant="body2" color="primary" sx={{ marginTop: 2, fontWeight: 600 }}>
                  View on GitHub →
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Projects;
