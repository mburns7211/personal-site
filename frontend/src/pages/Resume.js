import React from 'react';
import { Typography, Box, Button, Card, CardContent } from '@mui/material';
import PageHeader from '../components/PageHeader';
import ResumeFile from '../resources/Matthew_Burns_Resume.pdf';  // Import the resume PDF

const experience = [
  {
    title: 'Data Engineer',
    company: 'Clark Capital Management Group',
    location: 'Philadelphia, PA',
    // TODO: add start date (e.g. 'MMM YYYY – Present'); dates are hidden until set
    dates: null,
    bullets: [
      'Built and run an internal AI analytics assistant used across the firm, on curated Snowflake semantic layers',
      'Delivered versions of the assistant for sales territories, tax transitions, equities, operations, and internal teams',
      'Built an automated call-prep pipeline that emails Snowflake-driven advisor briefings to the sales team every morning',
      'Designed Snowflake semantic views and BI-ready layers for the Equities, Operations, Sales, and Marketing teams',
      'Built and maintain Matillion ETL pipelines ingesting SFTP account feeds, Salesforce, and HubSpot data into Snowflake',
      'Automated compliance-restriction reporting with scheduled orchestrations and daily email alerts',
      'Integrated Salesforce and Snowflake through Zero Copy data sharing and BI tables for opportunities, cases, and email activity',
      'Migrated legacy connectors to OAuth 2.0 ahead of a hard deadline',
      'Supported a platform migration with architecture diagrams for SaaS integrations and data masking, plus network and access testing',
      'Administer DEV, UAT, and PROD Snowflake environments, including role-based access, user onboarding, and masking policies',
      'Upgraded AWS Lambda functions off end-of-life Python runtimes',
      'Required code reviews before merges in Bitbucket and set up a review process for Matillion pull requests',
      'Rotated and cleaned up credentials and access tokens'
    ]
  }
  // TODO: add past roles here (title, company, location, dates, bullets)
];

const Resume = () => {
  return (
    <Box>
      <PageHeader
        eyebrow="Resume"
        title="Experience"
        action={
          <Button
            variant="outlined"
            href={ResumeFile}
            target="_blank"
            download="Matthew_Burns_Resume.pdf"
          >
            Download PDF
          </Button>
        }
      />

      <Box sx={{ display: 'grid', gap: 2 }}>
        {experience.map((role) => (
          <Card key={`${role.title}-${role.company}`}>
            <CardContent sx={{ padding: { xs: 3, md: 4 } }}>
              <Typography variant="h3" component="h2">{role.title}</Typography>
              <Typography variant="body1" color="primary" sx={{ fontWeight: 600 }}>
                {role.company}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {[role.dates, role.location].filter(Boolean).join(' · ')}
              </Typography>
              <Box
                component="ul"
                sx={{
                  margin: 0,
                  marginTop: 2.5,
                  paddingLeft: 2.5,
                  display: 'grid',
                  gap: 1,
                  '& li': { color: 'text.secondary', lineHeight: 1.6, paddingLeft: 0.5 },
                  '& li::marker': { color: 'primary.main' },
                }}
              >
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Resume;
