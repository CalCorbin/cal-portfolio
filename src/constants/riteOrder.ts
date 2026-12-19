export interface CaseStudyNote {
  id: string;
  title: string;
  summary: string;
  pin: { left: string; top: string };
  body: string[];
}

export const RITE_ORDER_URL = 'https://riteorder.com/';

export const RITE_ORDER_IMAGE = {
  src: '/rite-order-seating-chart.jpg',
  width: 1104,
  height: 920,
  alt: "Rite Order's seating chart: three rows of singers colored by voice part, one empty alto seat, Ruth Okafor waiting to be seated, and a count for each voice part.",
};

export const RITE_ORDER_LEDE =
  'A drag-and-drop seating chart for choir directors. I built it solo, front to back: the Go API, the React client, the Postgres schema, and the AWS deploy.';

export const RITE_ORDER_ABOUT = [
  'Directors build ensembles, keep one roster of singers, and save a named, dated seating arrangement for each concert, service, or sectional.',
  'Drag a singer to an empty seat, or drop one on another to swap them. Each voice part keeps its color, and every change saves as you make it. Full screen turns the chart into a display for the TV in the rehearsal room.',
  'Accounts are free and by invitation. I set each director up by hand.',
];

export const RITE_ORDER_STACK = [
  {
    layer: 'client',
    tools:
      'React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Zustand, dnd-kit',
  },
  {
    layer: 'server',
    tools:
      'Go with the standard library net/http, Postgres through pgx, golang-migrate',
  },
  {
    layer: 'infra',
    tools: 'Terraform on AWS: App Runner, RDS, ECR, SES, Route 53',
  },
];

export const RITE_ORDER_NOTES: CaseStudyNote[] = [
  {
    id: 'drag-and-drop',
    title: 'drag and drop',
    summary: 'Drop a singer on an empty seat, or on another singer to swap.',
    pin: { left: '92.4%', top: '34%' },
    body: [
      'dnd-kit handles the gesture. The moves themselves (assign, swap, unassign) are pure functions over the list of seats, so they are unit tested without rendering anything.',
      "After each move the client saves the arrangement's whole seat list in one PUT to /api/arrangements/{id}/seats, so the saved chart and the screen stay in step.",
    ],
  },
  {
    id: 'data-model',
    title: 'data model',
    summary: 'Every seat is a row, a side, and a position.',
    pin: { left: '50%', top: '15.7%' },
    body: [
      'Ensembles and singers each carry an owner. Arrangements and seats inherit ownership through their parents, and a join table lets one singer sing in two choirs and stay one name on the roster.',
      'Deleting a singer empties their seat (ON DELETE SET NULL) instead of deleting it, so the chart keeps its shape.',
    ],
  },
  {
    id: 'auth',
    title: 'auth',
    summary: 'Each name here is visible only to the director who added it.',
    pin: { left: '37.9%', top: '53.5%' },
    body: [
      'The session is one JWT in an HttpOnly, SameSite=Lax cookie. Every route requires it unless it is on a short public allowlist, and handlers receive the user ID as a parameter. A lint rule stops any other code from reading it out of the request context.',
      "The ownership check lives in each query's WHERE clause. Another director's row returns 404, the same as a missing one, so the API never confirms it exists.",
    ],
  },
  {
    id: 'deployment',
    title: 'deployment',
    summary: 'The whole app ships as one container.',
    pin: { left: '100%', top: '100%' },
    body: [
      'GitHub Actions builds one distroless image that serves both the API and the built client, pushes it to ECR, redeploys App Runner, and checks that production is serving the new build. Terraform describes the rest.',
      'App Runner gives no shell, so admin tools, like creating a director account, run from my laptop against the production database.',
    ],
  },
];

export const RITE_ORDER_TESTING = [
  'Server tests run against real Postgres. Each test gets its own schema on a shared instance, so no test sees another test’s rows.',
  'Client tests use Vitest and React Testing Library, and the seat moves are tested as plain functions.',
  'Every pull request runs the Go build, golangci-lint, the TypeScript type check, ESLint, and both test suites.',
];
