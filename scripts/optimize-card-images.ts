import sharp from 'sharp';

const CARD_IMAGE_SIZE = { width: 660, height: 550 };
const OUT_DIR = 'public/projects';

const SOURCES: Record<string, string> = {
  'rite-order': 'public/rite-order-seating-chart.jpg',
  'dumpling-ninja': 'public/dumpling-ninja.jpg',
  'dohyo-chat':
    'https://images.pexels.com/photos/35827169/pexels-photo-35827169.jpeg',
  'chicago-art':
    'https://images.pexels.com/photos/27991637/pexels-photo-27991637/free-photo-of-a-lion-statue-is-standing-in-the-middle-of-a-city-street.jpeg',
  minesweeper:
    'https://images.pexels.com/photos/4811240/pexels-photo-4811240.jpeg',
  hexclock: 'https://images.unsplash.com/photo-1550534791-2677533605ab',
  furbot: 'https://images.pexels.com/photos/5418837/pexels-photo-5418837.jpeg',
  'cat-chat': 'https://images.unsplash.com/photo-1549545931-59bf067af9ab',
  tictactoe:
    'https://images.pexels.com/photos/3400795/pexels-photo-3400795.jpeg',
  'elevator-game': 'https://images.unsplash.com/photo-1550479023-2a811e19dfd3',
  'cacti-corral':
    'https://images.unsplash.com/photo-1528475478853-5b89bed65c4c',
  tdd: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6',
};

const load = async (source: string): Promise<string | ArrayBuffer> => {
  if (!source.startsWith('https://')) return source;
  const res = await fetch(source);
  if (!res.ok) throw new Error(`${res.status} fetching ${source}`);
  return res.arrayBuffer();
};

const main = async () => {
  for (const [name, source] of Object.entries(SOURCES)) {
    await sharp(await load(source))
      .rotate()
      .resize({ ...CARD_IMAGE_SIZE, fit: 'cover' })
      .webp({ quality: 75 })
      .toFile(`${OUT_DIR}/${name}.webp`);
  }
};

void main();
