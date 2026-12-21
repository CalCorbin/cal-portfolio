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
    img: '/rite-order-seating-chart.jpg',
    description:
      'A drag-and-drop seating chart for choir directors. I built it solo, Go to React to AWS.',
    caseStudy: ROUTES.RITEORDER,
  },
  {
    id: 13,
    kind: 'play',
    title: 'Dumpling Ninja',
    link: 'https://dumpling-ninja-pink.vercel.app/',
    img: '/dumpling-ninja.jpg',
    description:
      "A math game I built with AI, based on my son's exact school curriculum.",
  },
  {
    id: 11,
    kind: 'play',
    title: 'Dohyō Chat',
    link: 'https://dohyo-chat.fly.dev/',
    img: 'https://images.pexels.com/photos/35827169/pexels-photo-35827169.jpeg',
    description: 'Join Dohyō Chat, a chat room for sumo enthusiasts!',
  },
  {
    id: 8,
    kind: 'work',
    title: 'Chicago Art Institute Explorer',
    link: ROUTES.CHICAGOART,
    img: 'https://images.pexels.com/photos/27991637/pexels-photo-27991637/free-photo-of-a-lion-statue-is-standing-in-the-middle-of-a-city-street.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description:
      'Search the Art Institute of Chicago collection for your favorite art pieces!',
  },
  {
    id: 10,
    kind: 'play',
    title: 'MineSweeper',
    link: ROUTES.MINESWEEPER,
    img: 'https://images.pexels.com/photos/4811240/pexels-photo-4811240.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description:
      'A simple game of MineSweeper. Click the squares to reveal the hidden mines!',
  },
  {
    id: 6,
    kind: 'play',
    title: 'HexClock',
    link: ROUTES.HEXCLOCK,
    img: 'https://images.unsplash.com/photo-1550534791-2677533605ab',
    description: 'A clock that changes color based on the time.',
  },
  {
    id: 7,
    kind: 'play',
    title: 'Furbot: The Discord Bot',
    link: 'https://github.com/CalCorbin/furbot',
    img: 'https://images.pexels.com/photos/5418837/pexels-photo-5418837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'A Discord bot for querying random information.',
  },
  {
    id: 4,
    kind: 'play',
    title: 'Cat Chat',
    link: ROUTES.CATCHAT,
    img: 'https://images.unsplash.com/photo-1549545931-59bf067af9ab',
    description:
      'Chat with an ornery virtual cat. See what the cat has to say!',
  },
  {
    id: 9,
    kind: 'play',
    title: 'Tic Tac Toe',
    link: ROUTES.TICTACTOE,
    img: 'https://images.pexels.com/photos/3400795/pexels-photo-3400795.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'A simple game of Tic Tac Toe. Click the squares to play!',
  },
  {
    id: 1,
    kind: 'play',
    title: 'Star Trek Elevator Game',
    link: 'https://github.com/CalCorbin/elevatorGame',
    img: 'https://images.unsplash.com/photo-1550479023-2a811e19dfd3',
    description: 'Ride the elevator of the Starship Enterprise!',
  },
  {
    id: 2,
    kind: 'play',
    title: 'Cacti Corral',
    link: 'https://github.com/CalCorbin/cacti-corral',
    img: 'https://images.unsplash.com/photo-1528475478853-5b89bed65c4c',
    description: 'Grow your own cactus and keep it alive!',
  },
  {
    id: 5,
    kind: 'work',
    title: 'Test Driven Development',
    link: 'https://github.com/CalCorbin/deck-graph/blob/main/src/services/cards.service.test.ts',
    img: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6',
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
