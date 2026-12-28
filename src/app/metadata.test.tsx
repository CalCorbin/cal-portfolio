import { render } from '@testing-library/react';

import { metadata as catChat } from './catchat/page';
import { metadata as chicagoArt } from './chicago-art/page';
import { metadata as hexClock } from './hexclock/page';
import { metadata as mineSweeper } from './minesweeper/page';
import LandingPage, { metadata as landing } from './page';
import ResumePage, { metadata as resume } from './resume/page';
import RiteOrderPage, { metadata as riteOrder } from './rite-order/page';
import { metadata as ticTacToe } from './tictactoe/page';

import type { Metadata } from 'next';

describe('page metadata', () => {
  it.each<[string, Metadata, string]>([
    ['/', landing, 'Cal Corbin | Senior Software Engineer'],
    ['/catchat', catChat, 'Cat Chat'],
    ['/chicago-art', chicagoArt, 'Chicago Art Institute Explorer'],
    ['/hexclock', hexClock, 'HexClock | Cal Corbin'],
    ['/minesweeper', mineSweeper, 'Mine Sweeper | Cal Corbin'],
    ['/resume', resume, 'Résumé | Cal Corbin'],
    ['/rite-order', riteOrder, 'Rite Order case study | Cal Corbin'],
    ['/tictactoe', ticTacToe, 'Tic Tac Toe | Cal Corbin'],
  ])('%s is titled', (_route, metadata, title) => {
    expect(metadata.title).toBe(title);
  });

  it('gives the homepage a description, canonical url, and share cards', () => {
    expect(landing).toMatchObject({
      description: expect.stringMatching(/Cal Corbin/) as string,
      alternates: { canonical: 'https://calcorbin.com/' },
      openGraph: {
        title: landing.title,
        images: 'https://calcorbin.com/og.png',
        url: 'https://calcorbin.com/',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        images: 'https://calcorbin.com/og.png',
      },
    });
  });

  it('describes Cal as a ProfilePage Person with social links', () => {
    render(<LandingPage />);
    const script = document.querySelector('script[type="application/ld+json"]');
    const jsonLd = JSON.parse(script?.textContent ?? '{}') as unknown;

    expect(jsonLd).toMatchObject({
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Cal Corbin',
        sameAs: [
          'https://www.linkedin.com/in/calcorbin/',
          'https://github.com/CalCorbin',
        ],
      },
    });
  });

  it('lets search engines index and follow the Rite Order case study', () => {
    expect(riteOrder.robots).toEqual({ index: true, follow: true });
  });

  it('describes the Rite Order case study as a WebPage', () => {
    render(<RiteOrderPage />);
    const script = document.querySelector('script[type="application/ld+json"]');
    const jsonLd = JSON.parse(script?.textContent ?? '{}') as unknown;

    expect(jsonLd).toEqual({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Rite Order case study | Cal Corbin',
      description: riteOrder.description,
      image: 'https://calcorbin.com/rite-order-seating-chart.jpg',
      url: 'https://calcorbin.com/rite-order',
    });
  });

  it('gives the résumé a canonical url, share cards, and a WebPage', () => {
    expect(resume).toMatchObject({
      alternates: { canonical: 'https://calcorbin.com/resume' },
      openGraph: { url: 'https://calcorbin.com/resume' },
      robots: { index: true, follow: true },
    });
    render(<ResumePage />);
    const script = document.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script?.textContent ?? '{}')).toMatchObject({
      '@type': 'WebPage',
      name: 'Résumé | Cal Corbin',
      url: 'https://calcorbin.com/resume',
    });
  });
});
