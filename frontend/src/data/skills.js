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
      'Role-based access & masking', 'Secure data sharing', 'Oracle', 'SQL Server'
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
    summary: 'Giving LLMs governed access to company data, so answers come from real queries, match the official numbers, and respect who can see what.',
    example: 'Built a firm-wide AI platform: Snowflake semantic views served to Claude through an MCP server over OAuth, with full role-based access. Business users prototype in a sandbox, and I standardize, secure, and promote their work through DEV, UAT, and PROD.',
    tools: [
      'Model Context Protocol (MCP)', 'Claude connectors & skills', 'Snowflake semantic views',
      'Snowflake Cortex AI_COMPLETE', 'OAuth & RBAC', 'Natural language to SQL',
      'Streamlit (prototypes)', 'pandas', 'scikit-learn'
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
    tools: ['AWS Lambda', 'Amazon EC2', 'Amazon S3', 'AWS IAM', 'Docker', 'Terraform', 'Jenkins', 'Git', 'CI/CD']
  },
  {
    title: 'Application development',
    summary: 'Back ends and interfaces for the data behind them.',
    example: 'Built a Python/Flask calculation engine and a React UI for a technology-asset system of record.',
    tools: ['Flask', 'React', 'REST API design']
  }
];
