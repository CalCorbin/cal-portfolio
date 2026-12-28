import { render, screen, within } from '@testing-library/react';

import '@testing-library/jest-dom';
import { RESUME_ROLES } from '../../constants/resume';
import Resume from './Resume';

describe('<Resume />', () => {
  beforeEach(() => {
    render(<Resume />);
  });

  it('names Cal and his title', () => {
    expect(
      screen.getByRole('heading', { level: 1, name: 'cal corbin' })
    ).toBeInTheDocument();
    expect(screen.getByText('senior software engineer')).toBeInTheDocument();
  });

  it('covers experience, skills, education, and projects in order', () => {
    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent);
    expect(headings).toEqual(['experience', 'skills', 'education', 'projects']);
  });

  it('lists every role with its company and highlights', () => {
    const roles = screen.getAllByRole('article');
    expect(roles).toHaveLength(RESUME_ROLES.length);
    RESUME_ROLES.forEach((role, index) => {
      const card = within(roles[index]);
      expect(card.getByText(role.company)).toBeInTheDocument();
      expect(card.getAllByRole('listitem')).toHaveLength(
        role.highlights.length
      );
    });
  });

  it("shows each role's dates as month and year", () => {
    const dates = screen
      .getAllByRole('article')
      .map((role) => role.querySelector('header p')?.textContent);
    expect(dates).toEqual([
      'Jul 2025 – Present',
      'Nov 2021 – Jul 2025',
      'Jul 2021 – Nov 2021',
    ]);
  });

  it('offers the pdf for download', () => {
    const links = screen.getAllByRole('link', { name: /download pdf/ });
    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => {
      expect(link).toHaveAttribute('href', '/cal-corbin-resume.pdf');
      expect(link).toHaveAttribute('download');
    });
  });

  it('gives contact links and keeps the phone number off the page', () => {
    expect(
      screen.getByRole('link', { name: 'calcorbin@gmail.com' })
    ).toHaveAttribute('href', 'mailto:calcorbin@gmail.com');
    expect(screen.queryByText(/550-6895/)).not.toBeInTheDocument();
  });

  it('keeps title and company apart in copied text', () => {
    const [firstRole] = screen.getAllByRole('article');
    expect(
      within(firstRole).getByRole('heading', { level: 3 })
    ).toHaveTextContent('Senior Software Engineer NCSA College Recruiting', {
      normalizeWhitespace: false,
    });
  });

  it('keeps degree and school apart in copied text', () => {
    const education = screen.getByRole('region', { name: 'education' });
    expect(education.querySelector('p')).toHaveTextContent(
      'B.A., Interdisciplinary Perspectives on the Environment The University of Oklahoma',
      { normalizeWhitespace: false }
    );
  });

  it('sends the closing link to the projects section', () => {
    expect(
      screen.getByRole('link', { name: 'see the projects' })
    ).toHaveAttribute('href', '/#projects');
  });

  it('wraps the résumé in a main landmark and links home', () => {
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'cal corbin' })).toHaveAttribute(
      'href',
      '/'
    );
  });
});
