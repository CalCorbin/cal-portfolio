import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

import '@testing-library/jest-dom';
import Talks from './Talks';

describe('<Talks/>', () => {
  beforeEach(() => {
    render(<Talks />);
  });

  it('should renders talks section', () => {
    const talksSection = screen.getByTestId('talks-section');
    expect(talksSection).toBeInTheDocument();

    const header = screen.getByText('tech talks');
    expect(header).toBeInTheDocument();
  });

  it('should render the first video by default', () => {
    const iframe = screen.getByTitle('Test Driven Development with Cypress');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/Az6Glc63tp0'
    );
  });

  it('should show the venue and year for each talk', () => {
    expect(screen.getByText('OKC WebDevs · 2024')).toBeInTheDocument();

    const nextButton = screen.getByLabelText('Next video');
    fireEvent.click(nextButton);
    expect(screen.getByText('ThunderPlains · 2019')).toBeInTheDocument();

    fireEvent.click(nextButton);
    expect(
      screen.getByText('FreeCodeCamp OKC / Techlahoma · 2020')
    ).toBeInTheDocument();
  });

  it('should navigate to the next video when next button is clicked', () => {
    const nextButton = screen.getByLabelText('Next video');
    fireEvent.click(nextButton);

    const iframe = screen.getByTitle('Shipping Good Software Fast');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/jg6-5EwdeZ0'
    );
  });

  it('should navigate to the previous video when previous button is clicked', () => {
    const nextButton = screen.getByLabelText('Next video');
    fireEvent.click(nextButton);

    const prevButton = screen.getByLabelText('Previous video');
    fireEvent.click(prevButton);

    const iframe = screen.getByTitle('Test Driven Development with Cypress');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/Az6Glc63tp0'
    );
  });

  it('should cycle to the last video when clicking previous on the first video', () => {
    const prevButton = screen.getByLabelText('Previous video');
    fireEvent.click(prevButton);

    const iframe = screen.getByTitle('Solve Problems, Not Syntax');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/wUD4sHZtIWE'
    );
  });

  it('should cycle to the first video when clicking next on the last video', () => {
    const nextButton = screen.getByLabelText('Next video');
    fireEvent.click(nextButton);
    fireEvent.click(nextButton);

    fireEvent.click(nextButton);

    const iframe = screen.getByTitle('Test Driven Development with Cypress');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube.com/embed/Az6Glc63tp0'
    );
  });

  it('should change the video when clicking on pagination dots', () => {
    const paginationDots = screen.getAllByRole('button', {
      name: /Go to video \d+/,
    });

    fireEvent.click(paginationDots[1]);

    let iframe = screen.getByTitle('Shipping Good Software Fast');
    expect(iframe).toBeInTheDocument();

    fireEvent.click(paginationDots[2]);

    iframe = screen.getByTitle('Solve Problems, Not Syntax');
    expect(iframe).toBeInTheDocument();

    fireEvent.click(paginationDots[0]);

    iframe = screen.getByTitle('Test Driven Development with Cypress');
    expect(iframe).toBeInTheDocument();
  });

  it('should verify the correct number of pagination dots', () => {
    const paginationDots = screen.getAllByRole('button', {
      name: /Go to video \d+/,
    });
    expect(paginationDots).toHaveLength(3);
  });
});
