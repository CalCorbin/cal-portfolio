import { render, screen } from '@testing-library/react';
import React from 'react';

import '@testing-library/jest-dom';
import Loading from './Loading';

describe('<Loading />', () => {
  it('should render', () => {
    render(<Loading />);
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });
});
