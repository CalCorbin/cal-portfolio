import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';

import '@testing-library/jest-dom';
import Header from './Header';

describe('<Header />', () => {
  const initialProps = {
    title: 'Test Header',
    repoLink: 'https://banana.com',
    useDarkMode: false,
  };

  const prepareComponent = (props = initialProps) =>
    render(<Header {...props} />);

  afterEach(cleanup);

  it('should render title passed in', () => {
    prepareComponent();
    expect(screen.getByText(initialProps.title)).toBeInTheDocument();
  });

  it('should render link passed in', () => {
    prepareComponent();
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      initialProps.repoLink
    );
  });

  it('should render aria-label for link', () => {
    prepareComponent();
    expect(screen.getByRole('link')).toHaveAttribute(
      'aria-label',
      `View the code for ${initialProps.title} on GitHub`
    );
  });

  it('should render the GitHub icon', () => {
    prepareComponent();
    expect(screen.getByTestId('code-sample-link')).toBeInTheDocument();
  });

  it('should default to black text', () => {
    prepareComponent();
    expect(screen.getByText(initialProps.title)).toHaveStyle(
      'color: rgb(0, 0, 0)'
    );
  });

  it('should render white text when useDarkMode is true', () => {
    prepareComponent({ ...initialProps, useDarkMode: true });
    expect(screen.getByText(initialProps.title)).toHaveStyle(
      'color: rgb(255, 255, 255)'
    );
  });
});
