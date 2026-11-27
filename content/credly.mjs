/* ==========================================================================
   content/credly.mjs — verified public digital credentials.

   Source   : https://www.credly.com/users/nadeemajeedch/badges  (public JSON
              endpoint /users/nadeemajeedch/badges.json, retrieved 27 Nov 2026)
   Images   : badge artwork served by images.credly.com, re-encoded to WebP at
              200 px for the web. Originals are not modified or substituted.
   Links    : each badge links to its own public verification page.

   Every field below is taken from the Credly record. Nothing is inferred:
   where Credly holds no expiry date, `expires` is null rather than guessed.
   ========================================================================== */

export const CREDLY_PROFILE =
  'https://www.credly.com/users/nadeemajeedch/badges/credly';

export const CREDLY_BADGES = [
  {
    group: 'Professional certification',
    title: 'Project Management Professional (PMP)®',
    issuer: 'Project Management Institute',
    issued: '2021-07-17',
    expires: '2030-07-17',
    url: 'https://www.credly.com/badges/761200ee-7c65-4bc0-94d2-189f30d1e709/public',
    img: 'assets/badges/project-management-professional-pmp.webp',
    skills: ['Benefit Analysis', 'Communications Management', 'Human Resource Management', 'PMP']
  },
  {
    group: 'Professional certification',
    title: 'PRINCE2 Agile® Practitioner',
    issuer: 'PeopleCert',
    issued: '2021-08-20',
    expires: '2026-03-13',
    url: 'https://www.credly.com/badges/5f636d08-13e9-4c88-b603-366e3032dbab/public',
    img: 'assets/badges/prince2-agile-practitioner.webp',
    skills: ['Business And Environmental Awareness', 'Business Case Development', 'Business Change Management', 'Change Control And Configuration Management']
  },
  {
    group: 'Professional certification',
    title: 'Professional Scrum Master™ I (PSM I)',
    issuer: 'Scrum.org',
    issued: '2021-07-11',
    expires: null,
    url: 'https://www.credly.com/badges/a1041e03-c429-4cee-afb7-1ab32808f0ca/public',
    img: 'assets/badges/professional-scrum-master-i-psm-i.webp',
    skills: ['Agile', 'PSM', 'Scrum', 'Scrum Master']
  },
  {
    group: 'Professional certification',
    title: 'ITIL 4 ® Foundation',
    issuer: 'PeopleCert',
    issued: '2021-08-24',
    expires: '2026-03-13',
    url: 'https://www.credly.com/badges/5aab8b18-6054-4436-8cdf-f03c744a4f03/public',
    img: 'assets/badges/itil-4-foundation.webp',
    skills: ['Adaptability', 'Availability Management', 'Business Change Management', 'Business Relationship Management']
  },
  {
    group: 'Data & AI',
    title: 'Google Advanced Data Analytics Professional Certificate(v.2)',
    issuer: 'Coursera',
    issued: '2026-11-11',
    expires: null,
    url: 'https://www.credly.com/badges/7f7eee21-24a6-4fc9-bb67-91cd9634f3eb/public',
    img: 'assets/badges/google-advanced-data-analytics-professional-certifi-1.webp',
    skills: ['Advanced Analytics', 'Applied Machine Learning', 'Data Cleansing', 'Data Structures']
  },
  {
    group: 'Data & AI',
    title: 'Unsupervised Machine Learning',
    issuer: 'Coursera',
    issued: '2026-08-20',
    expires: null,
    url: 'https://www.credly.com/badges/80015723-d82c-4ffa-a6c1-36111cac530f/public',
    img: 'assets/badges/unsupervised-machine-learning.webp',
    skills: ['Cluster Analysis', 'Dimensionality Reduction', 'K Means Clustering', 'Principal Component Analysis (PCA)']
  },
  {
    group: 'Data & AI',
    title: 'Practical Application of Gen AI for Project Managers',
    issuer: 'Project Management Institute',
    issued: '2025-03-27',
    expires: null,
    url: 'https://www.credly.com/badges/acc52bfd-6f4a-47a3-b8ad-0c3668e3a727/public',
    img: 'assets/badges/practical-application-of-gen-ai-for-project-manager.webp',
    skills: ['Artificial Intelligence (AI)', 'Productivity', 'Project Performance']
  },
  {
    group: 'Cybersecurity',
    title: 'Ethical Hacking with Kali Linux',
    issuer: 'Coursera',
    issued: '2026-08-20',
    expires: null,
    url: 'https://www.credly.com/badges/9faa2033-1a81-42b4-b7e6-534880de1026/public',
    img: 'assets/badges/ethical-hacking-with-kali-linux.webp',
    skills: ['Automation', 'Bash', 'Command-line', 'Cybersecurity']
  },
  {
    group: 'Cybersecurity',
    title: 'Exploitation and Penetration Testing with Metasploit',
    issuer: 'Coursera',
    issued: '2026-08-20',
    expires: null,
    url: 'https://www.credly.com/badges/dbe3db4d-5130-485b-a4e6-57670a7c031b/public',
    img: 'assets/badges/exploitation-and-penetration-testing-with-metasploi.webp',
    skills: ['Cybersecurity', 'Ethical Hacking', 'Exploit Development', 'Exploitation Techniques']
  },
  {
    group: 'Cybersecurity',
    title: 'Incident Response and Defense with OpenVAS',
    issuer: 'Coursera',
    issued: '2026-08-20',
    expires: null,
    url: 'https://www.credly.com/badges/ff7f60e5-4396-42a6-95bc-5f3098222e0d/public',
    img: 'assets/badges/incident-response-and-defense-with-openvas.webp',
    skills: ['Incident Response', 'OpenVAS', 'Remediation Planning', 'Risk Prioritization']
  },
  {
    group: 'Data & AI',
    title: 'Python for Data Science and AI',
    issuer: 'Coursera',
    issued: '2023-03-10',
    expires: null,
    url: 'https://www.credly.com/badges/f4df8e7a-3cfc-4a37-91ec-36a43dcde187/public',
    img: 'assets/badges/python-for-data-science-and-ai.webp',
    skills: ['Bokeh', 'Matplotlib', 'Python']
  },
  {
    group: 'Data & AI',
    title: 'Data Visualization with Python',
    issuer: 'Coursera',
    issued: '2023-06-16',
    expires: null,
    url: 'https://www.credly.com/badges/1b185e8d-74f4-494f-a605-e420e70ce434/public',
    img: 'assets/badges/data-visualization-with-python.webp',
    skills: ['And The Jupyter Notebook', 'Folium', 'Matplotlib', 'NumPy']
  },
  {
    group: 'Data engineering',
    title: 'Data Engineering Essentials',
    issuer: 'Coursera',
    issued: '2023-02-02',
    expires: null,
    url: 'https://www.credly.com/badges/f35297f0-cc5d-4138-8d4e-82e22ecc03bb/public',
    img: 'assets/badges/data-engineering-essentials.webp',
    skills: ['Big Data', 'Data Analysis', 'Data Engineering', 'Data Pipelines']
  },
  {
    group: 'Data engineering',
    title: 'Python Project for Data Engineering',
    issuer: 'Coursera',
    issued: '2023-03-30',
    expires: null,
    url: 'https://www.credly.com/badges/172989aa-324b-49dd-96b0-ab9674e1ae71/public',
    img: 'assets/badges/python-project-for-data-engineering.webp',
    skills: ['Data Engineer', 'Data Engineering', 'Data Science', 'ETL']
  },
  {
    group: 'Data engineering',
    title: 'Databases and SQL for Data Science',
    issuer: 'Coursera',
    issued: '2023-07-13',
    expires: null,
    url: 'https://www.credly.com/badges/e16e2ad4-e5e0-4aa8-a9e7-c7617897fcc6/public',
    img: 'assets/badges/databases-and-sql-for-data-science.webp',
    skills: ['Data Science', 'Db2', 'Jupyter Notebook', 'Python']
  },
  {
    group: 'Data engineering',
    title: 'Relational Databases (RDBMS) Essentials',
    issuer: 'Coursera',
    issued: '2023-07-09',
    expires: null,
    url: 'https://www.credly.com/badges/f4636514-8139-4428-8d7d-04324417c912/public',
    img: 'assets/badges/relational-databases-rdbms-essentials.webp',
    skills: ['Database Architecture', 'Database Design', 'MySQL', 'PostgreSQL']
  },
  {
    group: 'Data engineering',
    title: 'Relational Database Administration Essentials',
    issuer: 'Coursera',
    issued: '2023-07-24',
    expires: null,
    url: 'https://www.credly.com/badges/3601f131-0ceb-4054-8eb1-58790738b63d/public',
    img: 'assets/badges/relational-database-administration-essentials.webp',
    skills: ['Database Administration', 'Database Security', 'Database Servers', 'Databases']
  },
  {
    group: 'Data engineering',
    title: 'NoSQL Databases Essentials',
    issuer: 'Coursera',
    issued: '2023-07-27',
    expires: null,
    url: 'https://www.credly.com/badges/148c4129-cf90-4fc6-9039-58b1223cae4f/public',
    img: 'assets/badges/nosql-databases-essentials.webp',
    skills: ['Big Data', 'CRUD Operations', 'Cassandra', 'Cloud Database']
  },
  {
    group: 'Data engineering',
    title: 'Data Warehousing and BI Analytics Essentials',
    issuer: 'Coursera',
    issued: '2023-07-27',
    expires: null,
    url: 'https://www.credly.com/badges/73ed9eb5-9c0e-4e67-9e51-fcca8026d537/public',
    img: 'assets/badges/data-warehousing-and-bi-analytics-essentials-1.webp',
    skills: ['Business Intelligence', 'Cognos Analytics', 'Data Warehousing', 'Star And Snowflake Schema']
  },
  {
    group: 'Data engineering',
    title: 'Big Data with Spark and Hadoop Essentials',
    issuer: 'Coursera',
    issued: '2023-08-02',
    expires: null,
    url: 'https://www.credly.com/badges/56840c4d-59fb-43f5-a43e-1399d0ac0f7c/public',
    img: 'assets/badges/big-data-with-spark-and-hadoop-essentials.webp',
    skills: ['Apache Hadoop', 'Apache Spark', 'Big Data', 'Hive']
  },
  {
    group: 'Data engineering',
    title: 'Data Engineering and Machine Learning using Spark',
    issuer: 'Coursera',
    issued: '2023-08-07',
    expires: null,
    url: 'https://www.credly.com/badges/2a65b3e4-0670-4343-b80b-f8a4a9a55a17/public',
    img: 'assets/badges/data-engineering-and-machine-learning-using-spark.webp',
    skills: ['Apache Spark', 'Big Data', 'Data Engineering', 'ETL']
  },
  {
    group: 'Data engineering',
    title: 'ETL and Data Pipelines with Shell, Airflow and Kafka',
    issuer: 'Coursera',
    issued: '2023-07-25',
    expires: null,
    url: 'https://www.credly.com/badges/7033066c-bc75-403a-a9b5-a90efae4af0d/public',
    img: 'assets/badges/etl-and-data-pipelines-with-shell-airflow-and-kafka.webp',
    skills: ['Apache Airflow', 'Apache Kafka', 'Data Pipelines', 'ETL']
  },
  {
    group: 'Data engineering',
    title: 'Linux Commands & Shell Scripting Essentials V2',
    issuer: 'Coursera',
    issued: '2023-07-17',
    expires: null,
    url: 'https://www.credly.com/badges/21f18e4d-a00c-4bcd-8143-0618321c9ab5/public',
    img: 'assets/badges/linux-commands-shell-scripting-essentials-v2.webp',
    skills: ['Bash (Unix Shell)', 'Linux', 'Shell Script']
  },
];

/* Counts used in page copy, derived rather than typed by hand. */
export const CREDLY_COUNT = CREDLY_BADGES.length;
export const CREDLY_TOTAL_SKILLS = new Set(CREDLY_BADGES.flatMap((b) => b.skills)).size;
