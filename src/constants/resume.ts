export interface ResumeRole {
  title: string;
  company: string;
  startDate: string;
  endDate?: string;
  highlights: string[];
}

export interface ResumeProject {
  name: string;
  href: string;
  linkText: string;
  summary: string;
}

export const RESUME_PDF = '/cal-corbin-resume.pdf';

export const RESUME_LOCATION = 'Edmond, OK';

export const RESUME_SUMMARY =
  'Full-stack Software Engineer with 10+ years of experience shipping high-impact features, scaling platform infrastructure, and driving engineering quality initiatives.';

export const RESUME_ROLES: ResumeRole[] = [
  {
    title: 'Senior Software Engineer',
    company: 'NCSA College Recruiting',
    startDate: '2025-07',
    highlights: [
      'Owned end-to-end delivery of the Multi-Athlete feature (dual personas, collaboration tools, and mobile workflows), letting users manage multiple athletes on one platform.',
      'Stood up platform-wide observability by deploying Datadog RUM and instrumenting key user interactions, giving the team its first real-time visibility into front-end performance and bugs.',
      'Built a Cypress E2E testing framework from scratch, cutting deployment risk and enabling faster, more confident releases.',
      'Architected a cross-microservice athlete academics feature, setting the technical direction and integration patterns other teams built on.',
    ],
  },
  {
    title: 'Software Engineer',
    company: "O'Reilly Media",
    startDate: '2021-11',
    endDate: '2025-07',
    highlights: [
      "Led modernization of O'Reilly's usage-meter JavaScript library, the core tool tracking customer usage of books and video content, reaching 100% test coverage and converting it to TypeScript, eliminating a class of runtime bugs.",
      'Led the redesign of high-traffic customer reporting pages, partnering with design and product to build a reusable React + Material UI kit (TanStack Query, styled components, 100% Cypress coverage) that replaced legacy code across current and future reporting pages.',
      'Modernized a legacy Django backend that prepares BigQuery data for React applications, introducing Python linting standards and driving the service to 100% test coverage.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Artemis',
    startDate: '2021-07',
    endDate: '2021-11',
    highlights: [
      'Built a feature to measure greenhouse variables that helped a customer catch a mold problem early, saving them thousands of dollars.',
    ],
  },
];

export const RESUME_SKILLS = [
  { group: 'Languages', items: 'JavaScript, TypeScript, Go, Python' },
  {
    group: 'Frontend',
    items:
      'React, React Native, React Router, Redux, TanStack Query, Material UI, Next.js',
  },
  { group: 'Testing', items: 'Jest, React Testing Library, Cypress' },
  {
    group: 'Backend & Data',
    items:
      'Node.js, Django, Gin, GraphQL, MongoDB, PostgreSQL, MySQL, Firebase',
  },
  {
    group: 'Cloud & DevOps',
    items:
      'AWS (Lambda, EC2, Elastic Beanstalk, S3, RDS, Route 53, CloudWatch, IAM), Docker, Linux, Bash',
  },
];

export const RESUME_EDUCATION = {
  degree: 'B.A., Interdisciplinary Perspectives on the Environment',
  school: 'The University of Oklahoma',
};

export const RESUME_PROJECTS: ResumeProject[] = [
  {
    name: 'Personal Portfolio',
    href: '/',
    linkText: 'calcorbin.com',
    summary:
      'Full-stack site showcasing frontend projects, built with TypeScript, React, Next.js, GraphQL, React Query, and Firebase.',
  },
  {
    name: 'Art Institute of Chicago API',
    href: '/chicago-art',
    linkText: 'calcorbin.com/chicago-art',
    summary:
      'Frontend project integrating a public search API with TypeScript, React, and React Query.',
  },
  {
    name: 'Dohyo Chat',
    href: 'https://dohyo-chat.fly.dev/',
    linkText: 'dohyo-chat.fly.dev',
    summary:
      "A fullstack project I built using Go and TypeScript. It's a chatroom for people who are fans of sumo wrestling!",
  },
];
