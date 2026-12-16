import React from 'react';
import { Typography, Box, Card, CardContent, Chip } from '@mui/material';
import PageHeader from '../components/PageHeader';

const skillGroups = [
  {
    title: 'Data',
    skills: [
      'Snowflake', 'SQL', 'Matillion ETL', 'Data Modeling', 'BI Layer Design',
      'Semantic Views', 'RBAC and Data Masking', 'Data Sharing',
      'Multi-Environment Setup (DEV / UAT / PROD)'
    ]
  },
  {
    title: 'AI',
    skills: [
      'LLM-Powered Analytics Assistants', 'Semantic Layers for AI',
      'Automated Report Generation'
    ]
  },
  {
    title: 'Integrations',
    skills: ['Salesforce', 'HubSpot', 'SFTP File Ingestion', 'OAuth 2.0']
  },
  {
    title: 'Cloud and DevOps',
    skills: [
      'AWS (Lambda)', 'Python', 'Bitbucket', 'CI and Code Review Workflows',
      'Credential Management'
    ]
  },
  {
    title: 'Domain',
    skills: [
      'Wealth and Asset Management Data', 'Accounts, AUM, and Holdings',
      'Tax Transitions', 'Compliance'
    ]
  }
];

const Skills = () => {
  return (
    <Box>
      <PageHeader
        eyebrow="Skills"
        title="What I work with"
        subtitle="The tools and areas I use day to day, building data platforms for wealth and asset management."
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2 }}>
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <CardContent sx={{ padding: 3 }}>
              <Typography variant="h4" component="h2">{group.title}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, marginTop: 2 }}>
                {group.skills.map((skill) => (
                  <Chip key={skill} label={skill} size="small" />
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
