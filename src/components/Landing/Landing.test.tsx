import { cleanup, render, screen } from '@testing-library/react';

import '@testing-library/jest-dom';
import LandingPage from './Landing';

import type { ReactNode } from 'react';

jest.mock('next/head', () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => children,
}));

const metaContent = (selector: string) =>
  document.querySelector(selector)?.getAttribute('content');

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
    const script = document.querySelector(
      'script[type="application/ld+json"]'
    );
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
});
