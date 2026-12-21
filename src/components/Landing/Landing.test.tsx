import { cleanup, render, screen, within } from '@testing-library/react';

import '@testing-library/jest-dom';
import LandingPage from './Landing';

import type { ReactNode } from 'react';

jest.mock('next/head', () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => children,
}));

const metaContent = (selector: string) =>
  document.querySelector(selector)?.getAttribute('content');

const cardTitles = (region: HTMLElement) =>
  within(region)
    .getAllByRole('img')
    .map((img) => img.getAttribute('alt'));

describe('<Landing />', () => {
  beforeEach(() => {
    render(<LandingPage />);
  });

  afterEach(cleanup);
  it('should render all landing page elements', () => {
    expect(screen.getByText('cal corbin')).toBeInTheDocument();
    expect(screen.getByText('senior software engineer')).toBeInTheDocument();

    expect(screen.getByTestId('header-title')).toBeInTheDocument();
    expect(screen.getByTestId('bio-section')).toBeInTheDocument();
    expect(screen.getByTestId('talks-section')).toBeInTheDocument();

    expect(screen.getByTestId('cal-email')).toBeInTheDocument();
    expect(screen.getByTestId('cal-github')).toBeInTheDocument();
    expect(screen.getByTestId('cal-linkedin')).toBeInTheDocument();
    expect(screen.getByTestId('cal-discord')).toBeInTheDocument();
  });

  it('should show a plain-text email address visitors can copy', () => {
    const email = screen.getByRole('link', { name: 'calcorbin@gmail.com' });
    expect(email).toHaveAttribute('href', 'mailto:calcorbin@gmail.com');
  });

  it('should name each social link and wrap page content in a main landmark', () => {
    for (const name of [
      'Email Cal',
      'Cal on LinkedIn',
      'Cal on GitHub',
      'Cal on Discord',
    ]) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument();
    }

    const main = screen.getByRole('main');
    expect(within(main).getByTestId('bio-section')).toBeInTheDocument();
    expect(within(main).getByTestId('talks-section')).toBeInTheDocument();
    expect(within(main).getByTestId('projects-section')).toBeInTheDocument();
  });

  it('should set the homepage title, description, and canonical url', () => {
    expect(document.title).toBe('Cal Corbin | Senior Software Engineer');
    expect(metaContent('meta[name="description"]')).toMatch(/Cal Corbin/);
    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute('href')
    ).toBe('https://calcorbin.com/');
  });

  it('should set Open Graph and Twitter card tags', () => {
    expect(metaContent('meta[property="og:title"]')).toBe(document.title);
    expect(metaContent('meta[property="og:image"]')).toBe(
      'https://calcorbin.com/og.png'
    );
    expect(metaContent('meta[property="og:url"]')).toBe(
      'https://calcorbin.com/'
    );
    expect(metaContent('meta[property="og:type"]')).toBe('website');
    expect(metaContent('meta[name="twitter:card"]')).toBe(
      'summary_large_image'
    );
    expect(metaContent('meta[name="twitter:image"]')).toBe(
      'https://calcorbin.com/og.png'
    );
  });

  it('should describe Cal as a ProfilePage Person with social links', () => {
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

  it('should lead with substantive work and group playful builds underneath', () => {
    const work = screen.getByRole('region', { name: 'projects' });
    const play = screen.getByRole('region', { name: 'playground' });

    expect(
      work.compareDocumentPosition(play) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(cardTitles(work)).toEqual([
      'Rite Order',
      'Chicago Art Institute Explorer',
      'Test Driven Development',
    ]);
    expect(cardTitles(play)[0]).toBe('Dumpling Ninja');
    expect(cardTitles(play)).toEqual(
      expect.arrayContaining([
        'Dohyō Chat',
        'Cat Chat',
        'MineSweeper',
        'HexClock',
        'Tic Tac Toe',
      ])
    );
  });
});
