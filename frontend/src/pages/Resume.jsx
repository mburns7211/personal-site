import { Typography, Box, Button, Card, CardContent } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { languages, skillAreas } from '../data/skills';
import ResumeFile from '../resources/Matthew_Burns_Resume.pdf';  // Import the resume PDF

const profile = "Software and data engineer with 7+ years building data platforms, cloud pipelines, and AI tooling. Led petabyte-scale AWS migrations at JP Morgan Chase; now own the Snowflake platform and a governed AI analytics platform used by over half of an investment management firm.";

// Each company lists its roles newest first; dates on a role show promotions.
const experience = [
  {
    company: "Clark Capital Management Group",
    location: "Philadelphia, PA",
    dates: "May 2024 – Present",
    roles: [
      {
        title: "Data Engineer",
        dates: null,
        bullets: [
          "Own the firm's Snowflake platform across DEV, UAT, and PROD: access control, masking, and onboarding",
          "Built a governed AI analytics platform that over half the firm uses to query data in plain English",
          "Designed semantic models and BI-ready data layers used by sales, operations, investment, and marketing teams",
          "Build and maintain ~100 Matillion ELT jobs that ingest 20+ data sources into analytics-ready models",
          "Automated recurring reports and alerts, including AI-generated meeting briefings for the sales team",
          "Raised engineering standards with required code review, OAuth migrations, credential rotation, and runtime upgrades"
        ]
      }
    ]
  },
  {
    company: "JP Morgan Chase",
    location: null,
    dates: "2019 – 2024",
    roles: [
      {
        title: "Lead Software Engineer",
        dates: "2024",
        bullets: [
          "Led a three-person team as lead developer, partnering with 5–6 other team leads on project decisions",
          "Owned the landing-to-bronze stage of the enterprise data lake migration, cleansing data in flight",
          "Built the pipeline on Step Functions, Glue, and Spark, moving 15+ PB with 1000+ concurrent jobs"
        ]
      },
      {
        title: "Senior Software Engineer",
        dates: "2023 – 2024",
        bullets: [
          "Delivered new data lake capabilities with AWS Lambda, Glue, Spark, and Terraform",
          "Drove adoption of Apache Iceberg and Apache Airflow on the data lake platform"
        ]
      },
      {
        title: "Software Engineer",
        dates: "2019 – 2023",
        bullets: [
          "Helped build the firm's system of record for technology assets from the ground up as part of a small team",
          "Built a Python/Flask calculation engine, fed by Kafka, REST APIs, and SQL, that mapped assets to hosting",
          "Built a React UI for exploring technology assets",
          "Developed a machine learning model that clustered similar records to identify common assets"
        ]
      }
    ]
  },
  {
    company: "Liberty Mutual",
    location: null,
    dates: "Summer 2018",
    roles: [
      {
        title: "Software Engineer Intern",
        dates: null,
        bullets: [
          "Developed features for a Java Spring Boot eSign platform for agents and customers, with BDD tests in Cucumber",
          "Created training data for a machine learning model"
        ]
      }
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
        subtitle={profile}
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
        {experience.map((job) => (
          <Card key={job.company}>
            <CardContent sx={{ padding: { xs: 3, md: 4 } }}>
              <Typography variant="h3" component="h2">{job.company}</Typography>
              <Typography variant="body2" color="text.secondary">
                {[job.dates, job.location].filter(Boolean).join(' · ')}
              </Typography>
              {job.roles.map((role) => (
                <Box key={role.title} sx={{ marginTop: 2.5 }}>
                  <Typography variant="body1" color="primary" sx={{ fontWeight: 600 }}>
                    {role.title}
                    {role.dates && (
                      <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>
                        {` · ${role.dates}`}
                      </Box>
                    )}
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      margin: 0,
                      marginTop: 1,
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
                </Box>
              ))}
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
