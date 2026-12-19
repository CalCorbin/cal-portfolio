import { render, screen, fireEvent } from '@testing-library/react';

import '@testing-library/jest-dom';
import Chip from './Chip';

import type { Dispatch, SetStateAction } from 'react';

const applyUpdate = (update: SetStateAction<string[]>, previous: string[]) =>
  typeof update === 'function' ? update(previous) : update;

describe('<Chip/>', () => {
  const mockSetSelectedFilters: jest.MockedFunction<
    Dispatch<SetStateAction<string[]>>
  > = jest.fn();
  it('renders chip as inactive when not included in selected filters', () => {
    render(
      <Chip
        label="Polish Sausage"
        selectedFilters={[]}
        setSelectedFilters={mockSetSelectedFilters}
      />
    );

    const chip = screen.getByTestId('chip');
    expect(chip).toBeInTheDocument();
    expect(chip).not.toHaveClass('active');
  });

  it('renders chip as active when not included in selected filters', () => {
    render(
      <Chip
        label="Polish Sausage"
        selectedFilters={['Polish Sausage']}
        setSelectedFilters={mockSetSelectedFilters}
      />
    );
    const chip = screen.getByTestId('chip');
    expect(chip).toBeInTheDocument();
    expect(chip).toHaveClass('active');
  });

  it('should call setSelectedFilters to add its label when clicked', () => {
    render(
      <Chip
        label="Polish Sausage"
        selectedFilters={[]}
        setSelectedFilters={mockSetSelectedFilters}
      />
    );

    const chip = screen.getByTestId('chip');
    fireEvent.click(chip);

    expect(mockSetSelectedFilters).toHaveBeenCalled();

    const newState = applyUpdate(mockSetSelectedFilters.mock.calls[0][0], []);

    expect(newState).toEqual(['Polish Sausage']);
  });

  it('should call setSelectedFilters to remove its label when clicked', () => {
    render(
      <Chip
        label="Polish Sausage"
        selectedFilters={['Polish Sausage']}
        setSelectedFilters={mockSetSelectedFilters}
      />
    );

    const chip = screen.getByTestId('chip');
    fireEvent.click(chip);

    expect(mockSetSelectedFilters).toHaveBeenCalled();

    const newState = applyUpdate(mockSetSelectedFilters.mock.calls[0][0], [
      'Polish Sausage',
    ]);

    expect(newState).toEqual([]);
  });
});
