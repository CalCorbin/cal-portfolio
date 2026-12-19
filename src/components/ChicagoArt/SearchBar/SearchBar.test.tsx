import { render, screen, fireEvent, createEvent } from '@testing-library/react';

import '@testing-library/jest-dom';
import SearchBar, { SEARCH_RESULTS_PATH } from './SearchBar';

const mockPush = jest.fn();
let mockSearchParams = new URLSearchParams();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => mockSearchParams,
}));

beforeEach(() => {
  mockSearchParams = new URLSearchParams();
});

describe('<SearchBar /> Input Behavior', () => {
  beforeEach(() => {
    render(<SearchBar />);
  });

  it('should enter a search term and trigger a search', () => {
    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, { target: { value: 'monet is an artist' } });

    const searchButton = screen.getByTestId('search-button');
    fireEvent.click(searchButton);
    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining(
        `${SEARCH_RESULTS_PATH}?q=monet%20is%20an%20artist`
      )
    );
  });

  it('should not trigger search when search term is empty', () => {
    const searchButton = screen.getByTestId('search-button');
    fireEvent.click(searchButton);
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should not trigger search by pressing a random key', () => {
    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, { target: { value: 'monet is an artist' } });

    fireEvent.keyDown(searchInput, { key: 'shift', code: 'ShiftLeft' });
    expect(mockPush).not.toHaveBeenCalled();
  });

  it('should not trigger a search with bad text input', () => {
    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, { target: { value: '      ' } });

    const searchButton = screen.getByTestId('search-button');
    fireEvent.click(searchButton);
    expect(mockPush).not.toHaveBeenCalled();
  });
});

describe('<SearchBar /> URL Parameter handling', () => {
  afterEach(() => jest.clearAllMocks());

  it('should show custom search path when provided', () => {
    mockSearchParams = new URLSearchParams('?q=test+query');
    render(<SearchBar searchPath="/hobbits/shire" />);

    const searchInput = screen.getByTestId('search-input');
    expect(searchInput).toHaveValue('test query');
    screen.getByTestId('search-button').click();

    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining(`/hobbits/shire?q=test%20query`)
    );
  });

  it('should show search term from url in the input', () => {
    mockSearchParams = new URLSearchParams('?q=test+query');
    render(<SearchBar />);

    const searchInput = screen.getByTestId('search-input');
    expect(searchInput).toHaveValue('test query');
    screen.getByTestId('search-button').click();

    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining(`${SEARCH_RESULTS_PATH}?q=test%20query`)
    );
  });

  it('should update search term when URL query parameter changes', () => {
    mockSearchParams = new URLSearchParams('?q=initial+query');

    const { rerender } = render(<SearchBar />);

    expect(screen.getByTestId('search-input')).toHaveValue('initial query');

    mockSearchParams = new URLSearchParams('?q=updated+query');

    rerender(<SearchBar />);
    expect(screen.getByTestId('search-input')).toHaveValue('updated query');
  });

  it('should handle very long search terms correctly', () => {
    render(<SearchBar />);

    const veryLongTerm = 'a'.repeat(2000);
    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, { target: { value: veryLongTerm } });
    fireEvent.click(screen.getByTestId('search-button'));

    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining(`${SEARCH_RESULTS_PATH}?q=${veryLongTerm}`)
    );
  });

  it('should handle special characters in search terms', () => {
    render(<SearchBar />);

    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, {
      target: { value: '油画 & symbols %20 ?' },
    });
    fireEvent.click(screen.getByTestId('search-button'));

    expect(mockPush).toHaveBeenCalled();

    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent('油画 & symbols %20 ?'))
    );
  });

  it('should prevent default form submission and use router navigation instead', () => {
    render(<SearchBar />);

    const form = screen.getByTestId('search-form');
    const searchInput = screen.getByTestId('search-input');
    fireEvent.change(searchInput, { target: { value: 'test query' } });

    const submitEvent = createEvent.submit(form);
    const preventDefault = jest.fn();
    submitEvent.preventDefault = preventDefault;
    fireEvent(form, submitEvent);

    expect(preventDefault).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalled();
  });
});
