import ROUTES from './routes';

export type ProjectKind = 'work' | 'play';

export interface Project {
  id: number;
  kind: ProjectKind;
  title: string;
  img: string;
  link: string;
  description: string;
  caseStudy?: string;
}

const PROJECTS: Project[] = [
  {
    id: 12,
    kind: 'work',
    title: 'Rite Order',
    link: 'https://riteorder.com/',
    img: '/projects/rite-order.webp',
    description:
      'A drag-and-drop seating chart for choir directors. I built it solo, Go to React to AWS.',
    caseStudy: ROUTES.RITEORDER,
  },
  {
    id: 13,
    kind: 'play',
    title: 'Dumpling Ninja',
    link: 'https://dumpling-ninja-pink.vercel.app/',
    img: '/projects/dumpling-ninja.webp',
    description:
      "A math game I built with AI, based on my son's exact school curriculum.",
  },
  {
    id: 11,
    kind: 'play',
    title: 'Dohyō Chat',
    link: 'https://dohyo-chat.fly.dev/',
    img: '/projects/dohyo-chat.webp',
    description: 'Join Dohyō Chat, a chat room for sumo enthusiasts!',
  },
  {
    id: 8,
    kind: 'work',
    title: 'Chicago Art Institute Explorer',
    link: ROUTES.CHICAGOART,
    img: '/projects/chicago-art.webp',
    description:
      'Search the Art Institute of Chicago collection for your favorite art pieces!',
  },
  {
    id: 10,
    kind: 'play',
    title: 'MineSweeper',
    link: ROUTES.MINESWEEPER,
    img: '/projects/minesweeper.webp',
    description:
      'A simple game of MineSweeper. Click the squares to reveal the hidden mines!',
  },
  {
    id: 6,
    kind: 'play',
    title: 'HexClock',
    link: ROUTES.HEXCLOCK,
    img: '/projects/hexclock.webp',
    description: 'A clock that changes color based on the time.',
  },
  {
    id: 7,
    kind: 'play',
    title: 'Furbot: The Discord Bot',
    link: 'https://github.com/CalCorbin/furbot',
    img: '/projects/furbot.webp',
    description: 'A Discord bot for querying random information.',
  },
  {
    id: 4,
    kind: 'play',
    title: 'Cat Chat',
    link: ROUTES.CATCHAT,
    img: '/projects/cat-chat.webp',
    description:
      'Chat with an ornery virtual cat. See what the cat has to say!',
  },
  {
    id: 9,
    kind: 'play',
    title: 'Tic Tac Toe',
    link: ROUTES.TICTACTOE,
    img: '/projects/tictactoe.webp',
    description: 'A simple game of Tic Tac Toe. Click the squares to play!',
  },
  {
    id: 1,
    kind: 'play',
    title: 'Star Trek Elevator Game',
    link: 'https://github.com/CalCorbin/elevatorGame',
    img: '/projects/elevator-game.webp',
    description: 'Ride the elevator of the Starship Enterprise!',
  },
  {
    id: 2,
    kind: 'play',
    title: 'Cacti Corral',
    link: 'https://github.com/CalCorbin/cacti-corral',
    img: '/projects/cacti-corral.webp',
    description: 'Grow your own cactus and keep it alive!',
  },
  {
    id: 5,
    kind: 'work',
    title: 'Test Driven Development',
    link: 'https://github.com/CalCorbin/deck-graph/blob/main/src/services/cards.service.test.ts',
    img: '/projects/tdd.webp',
    description:
      'Jest tests for a rate-limited API client: success, failures, network errors, and request pacing with fake timers.',
  },
];

export interface ProjectGroup {
  kind: ProjectKind;
  heading: string;
  blurb?: string;
}

export const PROJECT_GROUPS: ProjectGroup[] = [
  { kind: 'work', heading: 'projects' },
  {
    kind: 'play',
    heading: 'playground',
    blurb: 'Games, toys, and experiments I built because they sounded fun.',
  },
];

export default PROJECTS;
