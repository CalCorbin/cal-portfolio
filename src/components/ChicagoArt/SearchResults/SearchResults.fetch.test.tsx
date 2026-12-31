import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';

import '@testing-library/jest-dom';
import {
  mockArtworkResponse,
  mockArtworkTypesResponse,
  mockCollectionsResponse,
} from '../../../hooks/testData';
import SearchResults from './SearchResults';

const mockSearchParams = new URLSearchParams('q=monet');

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => mockSearchParams,
}));

const jsonResponse = (body: unknown, ok = true, status = 200) =>
  Promise.resolve({
    ok,
    status,
    json: () => Promise.resolve(body),
  });

const setup = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={queryClient}>
      <SearchResults />
    </QueryClientProvider>
  );
};

describe('<SearchResults /> API failures', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('shows the error state when the search response is not ok', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('artwork-types')) {
        return jsonResponse(mockArtworkTypesResponse);
      }
      return jsonResponse(mockCollectionsResponse, false, 503);
    });

    setup();

    expect(await screen.findByText('Something went wrong')).toBeInTheDocument();
    expect(screen.queryByText('No results found')).not.toBeInTheDocument();
    expect(
      screen.queryByText(mockArtworkResponse.data?.[0]?.title ?? '')
    ).not.toBeInTheDocument();
  });

  it('shows the error state when the artwork payload is malformed', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('artwork-types')) {
        return jsonResponse(mockArtworkTypesResponse);
      }
      if (url.includes('/search')) {
        return jsonResponse(mockCollectionsResponse);
      }
      return jsonResponse({ data: 'UNTRUSTED PAYLOAD' });
    });

    setup();

    expect(await screen.findByText('Something went wrong')).toBeInTheDocument();
    expect(screen.queryByText('UNTRUSTED PAYLOAD')).not.toBeInTheDocument();
  });

  it('renders a live artwork whose title is null', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('artwork-types')) {
        return jsonResponse(mockArtworkTypesResponse);
      }
      if (url.includes('/search')) {
        return jsonResponse({
          data: [{ id: 272623 }],
          pagination: {
            total: 1,
            limit: 12,
            offset: 0,
            total_pages: 1,
            current_page: 1,
          },
        });
      }
      return jsonResponse({
        data: [
          {
            id: 272623,
            title: null,
            thumbnail: {
              lqip: 'data:image/gif;base64,R0lGODlhBwAFAPUAA',
              width: 2975,
              height: 2089,
              alt_text: 'Japanese Books',
            },
            artwork_type_title: 'Book',
            artist_id: null,
            artist_title: null,
            image_id: '951ac9e2-38d5-c5e3-2297-7ea6395834fc',
          },
        ],
      });
    });

    setup();

    expect(
      await screen.findByTestId(
        'art-listing-951ac9e2-38d5-c5e3-2297-7ea6395834fc'
      )
    ).toBeInTheDocument();
    expect(screen.getByAltText('Japanese Books')).toBeInTheDocument();
    expect(screen.queryByText('Something went wrong')).not.toBeInTheDocument();
  });
});
