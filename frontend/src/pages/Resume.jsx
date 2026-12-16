import { Typography, Box, Button, Card, CardContent } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { languages, skillAreas } from '../data/skills';
import ResumeFile from '../resources/Matthew_Burns_Resume.pdf';  // Import the resume PDF

const experience = [
  {
    title: 'Data Engineer',
    company: 'Clark Capital Management Group',
    location: 'Philadelphia, PA',
    dates: 'May 2024 – Present',
    bullets: [
      'Built a governed AI platform used across the firm: Snowflake semantic views served to Claude through an MCP server over OAuth, with full role-based access',
      'Set up a sandbox → DEV → UAT → PROD path where business users prototype AI artifacts that are then standardized and secured before wider release',
      'Designed semantic views that teams query directly in Claude chat, with answers that match official reporting',
      'Delivered AI tooling for sales territories, tax transitions, equities, operations, and internal teams',
      'Generated advisor call-prep briefings with Cortex AI_COMPLETE in a Snowflake procedure, called from a Claude skill',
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
  },
  {
    title: 'Lead Software Engineer',
    company: 'JP Morgan Chase',
    dates: '2024',
    bullets: [
      'Led a team of engineers migrating on-prem data to the cloud while continuing as lead developer',
      'Developed and supported the AWS migration pipeline on Step Functions, Glue ETL, and Apache Spark',
      'Moved over 15 petabytes of historical and new data to the cloud',
      'Enabled 1000+ data migration jobs to run at once through scalable AWS architecture',
      'Standardized data to company-wide standards by enforcing formats, cleaning data, and converting fields'
    ]
  },
  {
    title: 'Senior Software Engineer',
    company: 'JP Morgan Chase',
    dates: '2023 – 2024',
    bullets: [
      'Served as a senior engineer on the JPMC data lake project, delivering new functionality for business needs',
      'Developed AWS Lambda functions and Glue jobs using Python, Spark, and Terraform',
      'Led initiatives to adopt new technologies, including Apache Iceberg and Apache Airflow'
    ]
  },
  {
    title: 'Software Engineer',
    company: 'JP Morgan Chase',
    dates: '2019 – 2023',
    bullets: [
      'Built a system of record for JPMC technology assets from the ground up with a small team',
      'Created data pipelines feeding a calculation engine that identified assets in use, their hosting, and metadata',
      'Built the calculation engine with Python and Flask, consuming data via Apache Kafka, REST APIs, and SQL',
      'Built a React UI to visualize technology assets',
      'Created a machine learning model that clustered similar records to identify common assets'
    ]
  },
  {
    title: 'Software Engineer Intern',
    company: 'Liberty Mutual',
    dates: 'Summer 2018',
    bullets: [
      'Developed and tested features for a Java Spring Boot eSign platform for agents and customers',
      'Wrote BDD tests using Cucumber',
      'Helped train a machine learning model by creating training data'
    ]
  }
];

const education = [
  {
    title: 'B.S. in Computer Science',
    company: 'University of Maryland',
    dates: '2015 – 2019'
  }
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

      <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2, marginTop: 5, marginBottom: 2 }}>
        <Typography variant="h3" component="h2">Skills</Typography>
        <Button component={RouterLink} to="/skills" size="small">Details</Button>
      </Box>
      <Card>
        <CardContent sx={{ padding: { xs: 3, md: 4 } }}>
          <Box
            component="dl"
            sx={{
              margin: 0,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '200px 1fr' },
              columnGap: 3,
              rowGap: { xs: 0.5, sm: 1.25 },
              '& dt': { fontWeight: 600 },
              '& dd': { margin: 0, color: 'text.secondary', marginBottom: { xs: 1.5, sm: 0 } },
            }}
          >
            <dt>Languages</dt>
            <dd>{languages.join(', ')}</dd>
            {skillAreas.map((area) => (
              <Box component="div" key={area.title} sx={{ display: 'contents' }}>
                <dt>{area.title}</dt>
                <dd>{area.tools.join(', ')}</dd>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h3" component="h2" sx={{ marginTop: 5, marginBottom: 2 }}>
        Education
      </Typography>
      <Box sx={{ display: 'grid', gap: 2 }}>
        {education.map((item) => (
          <Card key={`${item.title}-${item.company}`}>
            <CardContent sx={{ padding: { xs: 3, md: 4 } }}>
              <Typography variant="h3" component="h3">{item.company}</Typography>
              <Typography variant="body1" color="primary" sx={{ fontWeight: 600 }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {item.dates}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Resume;
