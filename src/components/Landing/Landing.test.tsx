import { cleanup, render, screen, within } from '@testing-library/react';

import '@testing-library/jest-dom';
import LandingPage from './Landing';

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

  it('should link to the résumé page from the header', () => {
    const header = screen.getByTestId('header-title');
    expect(
      within(header).getByRole('link', { name: /read my résumé/ })
    ).toHaveAttribute('href', '/resume');
  });

  it('should give the projects section an anchor other pages can link to', () => {
    expect(screen.getByTestId('projects-section')).toHaveAttribute(
      'id',
      'projects'
    );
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
