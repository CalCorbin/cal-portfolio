import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import '@testing-library/jest-dom';
import Card from './Card';

import type { CardProps } from './Card';

describe('Card', () => {
  const initialProps: CardProps = {
    data: {
      id: 1,
      kind: 'play',
      title: 'Star Trek Next Generation Elevator Game',
      link: 'https://github.com/CalCorbin/elevatorGame',
      img: 'https://images.unsplash.com/photo-1550479023-2a811e19dfd3',
      description: 'Ride an elevator in the Enterprise as much as you want',
    },
  };

  const prepareComponent = (props = initialProps) =>
    render(<Card {...props} />);
  afterEach(cleanup);

  it('should render title', () => {
    prepareComponent();
    expect(screen.getByText(initialProps.data.title)).toBeInTheDocument();
  });

  it('should render image', () => {
    prepareComponent();
    expect(screen.getByTestId('card-image-1')).toBeInTheDocument();
  });

  it('should lazy-load the image with reserved dimensions', () => {
    prepareComponent();
    const image = screen.getByTestId('card-image-1');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveAttribute('width', '288');
    expect(image).toHaveAttribute('height', '240');
  });

  it('should render link', () => {
    prepareComponent();
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      initialProps.data.link
    );
  });

  it('should not render description if user is not hovering over card', () => {
    prepareComponent();
    expect(screen.getByTestId('card-overlay')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
  });

  it('should render description if user is hovering over card', async () => {
    const user = userEvent;
    prepareComponent();

    const card = screen.getByTestId('card-image-1');
    await user.hover(card);
    expect(screen.getByTestId('card-overlay')).toHaveAttribute(
      'aria-hidden',
      'false'
    );
  });

  it('should not render a case study link when the project has none', () => {
    prepareComponent();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('should render a case study link next to the card link', () => {
    prepareComponent({
      data: { ...initialProps.data, caseStudy: '/case-study' },
    });
    expect(
      screen.getByRole('link', { name: /read the case study/ })
    ).toHaveAttribute('href', '/case-study');
    expect(
      screen.getByRole('link', { name: new RegExp(initialProps.data.title) })
    ).toHaveAttribute('href', initialProps.data.link);
  });
});
