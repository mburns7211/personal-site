// Single source for the skills shown on the Skills page and the Resume page.
// Keep frontend/resume/resume.html in step when this changes.

export const languages = ['Python', 'SQL', 'Java', 'JavaScript'];

export const skillAreas = [
  {
    title: 'Data platforms',
    summary: 'Designing and running cloud data warehouses, from ingestion to the tables analysts query.',
    example: 'Run a Snowflake platform across DEV, UAT, and PROD: pipelines, modeled layers, access roles, and masking policies.',
    tools: [
      'Snowflake', 'Matillion', 'Data modeling', 'Semantic views',
      'Role-based access & masking', 'Secure data sharing', 'Relational databases'
    ]
  },
  {
    title: 'Distributed data processing',
    summary: 'Moving and transforming data at petabyte scale.',
    example: 'Helped migrate 15+ PB from on-prem to AWS, with 1000+ Spark and Glue jobs running in parallel.',
    tools: [
      'Apache Spark / PySpark', 'Apache Kafka', 'Apache Airflow', 'Apache Iceberg',
      'AWS Glue', 'Amazon Athena', 'AWS Step Functions'
    ]
  },
  {
    title: 'AI for analytics',
    summary: 'Putting LLMs on top of governed data, so answers come from real queries rather than guesses.',
    example: 'Built a natural-language analytics assistant used across the firm. It turns questions into SQL over curated semantic models, within each user\'s access.',
    tools: [
      'Snowflake Cortex', 'LLM APIs', 'Natural language to SQL', 'Semantic models',
      'pandas', 'scikit-learn'
    ]
  },
  {
    title: 'Integrations',
    summary: 'Getting data out of other systems reliably, whatever shape it arrives in.',
    example: 'Brought CRM, marketing, and vendor account feeds into one warehouse; earlier, consumed Kafka streams and REST APIs for an enterprise asset inventory.',
    tools: [
      'REST APIs', 'OAuth 2.0', 'Event streams (Kafka)', 'SFTP file feeds',
      'Salesforce', 'HubSpot', 'Zero-copy data sharing'
    ]
  },
  {
    title: 'Cloud & DevOps',
    summary: 'Infrastructure as code, and changes that are reviewed before they ship.',
    example: 'Built Lambda and Glue infrastructure with Terraform, and set up required code review for warehouse and pipeline changes.',
    tools: ['AWS Lambda', 'Amazon S3', 'AWS IAM', 'Docker', 'Terraform', 'Git', 'CI/CD']
  },
  {
    title: 'Application development',
    summary: 'Back ends and interfaces for the data behind them.',
    example: 'Built a Python/Flask calculation engine and a React UI for a technology-asset system of record.',
    tools: ['Flask', 'React', 'REST API design']
  }
];
