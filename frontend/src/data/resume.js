// Resume content for the Resume page. Keep frontend/resume/resume.html (the PDF) in step.

export const profile =
  'Software and data engineer with 7+ years building data platforms, cloud pipelines, and AI tooling. ' +
  'Led petabyte-scale AWS migrations at JP Morgan Chase; now own the Snowflake platform and a governed ' +
  'AI analytics platform used by over half of an investment management firm.';

// Each company lists its roles newest first; a role's own dates show promotions.
export const experience = [
  {
    company: 'Clark Capital Management Group',
    location: 'Philadelphia, PA',
    dates: 'May 2024 – Present',
    roles: [
      {
        title: 'Data Engineer',
        bullets: [
          "Own the firm's Snowflake platform across DEV, UAT, and PROD: access control, masking, and onboarding",
          'Built a governed AI analytics platform that over half the firm uses to query data in plain English',
          'Designed semantic models and BI-ready data layers used by sales, operations, investment, and marketing teams',
          'Build and maintain ~100 Matillion ELT jobs that ingest 20+ data sources into analytics-ready models',
          'Automated recurring reports and alerts, including AI-generated meeting briefings for the sales team',
          'Raised engineering standards with required code review, OAuth migrations, credential rotation, and runtime upgrades',
        ],
      },
    ],
  },
  {
    company: 'JP Morgan Chase',
    dates: '2019 – 2024',
    roles: [
      {
        title: 'Lead Software Engineer',
        dates: '2024',
        bullets: [
          'Led a three-person team as lead developer, partnering with 5–6 other team leads on project decisions',
          'Owned the landing-to-bronze stage of the enterprise data lake migration, cleansing data in flight',
          'Built the pipeline on Step Functions, Glue, and Spark, moving 15+ PB with 1000+ concurrent jobs',
        ],
      },
      {
        title: 'Senior Software Engineer',
        dates: '2023 – 2024',
        bullets: [
          'Delivered new data lake capabilities with AWS Lambda, Glue, Spark, and Terraform',
          'Drove adoption of Apache Iceberg and Apache Airflow on the data lake platform',
        ],
      },
      {
        title: 'Software Engineer',
        dates: '2019 – 2023',
        bullets: [
          "Helped build the firm's system of record for technology assets from the ground up as part of a small team",
          'Built a Python/Flask calculation engine, fed by Kafka, REST APIs, and SQL, that mapped assets to hosting',
          'Built a React UI for exploring technology assets',
          'Developed a machine learning model that clustered similar records to identify common assets',
        ],
      },
    ],
  },
  {
    company: 'Liberty Mutual',
    dates: 'Summer 2018',
    roles: [
      {
        title: 'Software Engineer Intern',
        bullets: [
          'Developed features for a Java Spring Boot eSign platform for agents and customers, with BDD tests in Cucumber',
          'Created training data for a machine learning model',
        ],
      },
    ],
  },
];

export const education = [
  { school: 'University of Maryland', degree: 'B.S. in Computer Science', dates: '2015 – 2019' },
];

export const accomplishments = ['JPMC AWS DeepRacer City Finalist', 'Eagle Scout'];
