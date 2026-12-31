import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';

import { mockArtworkResponse, mockCollectionsResponse } from './testData';
import useArtworkSearch from './useArtworkSearch';

import type React from 'react';

global.fetch = jest.fn();

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  const QueryWrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return QueryWrapper;
};

describe('useArtworkSearch hook', () => {
  const ids =
    '?ids=122232%2C2344%2C20392%2C154136%2C86421%2C8585%2C74065%2C182567%2C12380%2C23468%2C186425%2C9512';
  const fields =
    '&fields=id%2Ctitle%2Cimage_id%2Cartist_title%2Cthumbnail%2Cartist_id%2Cartwork_type_title';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches artwork data with the provided search term', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('/search')) {
        expect(url.includes('monet')).toBe(true);
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockCollectionsResponse),
        });
      } else {
        expect(url).toContain(ids);
        expect(url).toContain(fields);

        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockArtworkResponse),
        });
      }
    });

    const { result } = renderHook(() => useArtworkSearch('monet'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    const mockResultData = {
      data: mockArtworkResponse.data,
      pagination: mockCollectionsResponse.pagination,
    };
    expect(result.current.data).toEqual(mockResultData);

    expect(fetch).toHaveBeenCalledTimes(2);

    expect(fetch).toHaveBeenNthCalledWith(
      1,
      'https://api.artic.edu/api/v1/artworks/search?params=%7B%22q%22%3A%22monet%22%2C%22fields%22%3A%5B%22id%22%5D%2C%22limit%22%3A12%2C%22page%22%3A1%7D',
      { referrerPolicy: 'no-referrer' }
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://api.artic.edu/api/v1/artworks?ids=122232%2C2344%2C20392%2C154136%2C86421%2C8585%2C74065%2C182567%2C12380%2C23468%2C186425%2C9512&fields=id%2Ctitle%2Cimage_id%2Cartist_title%2Cthumbnail%2Cartist_id%2Cartwork_type_title',
      { referrerPolicy: 'no-referrer' }
    );
  });

  it('should fetch artwork data with search term and selected filters', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) => {
      if (url.includes('/search')) {
        expect(url.includes('thunder')).toBe(true);
        expect(url.includes('Print')).toBe(true);
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockCollectionsResponse),
        });
      } else {
        expect(url).toContain(ids);
        expect(url).toContain(fields);

        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockArtworkResponse),
        });
      }
    });

    const { result } = renderHook(
      () =>
        useArtworkSearch('thunder', 1, ['Print', 'Costume and Accessories']),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(fetch).toHaveBeenNthCalledWith(
      1,
      'https://api.artic.edu/api/v1/artworks/search?params=%7B%22q%22%3A%22thunder%22%2C%22fields%22%3A%5B%22id%22%5D%2C%22limit%22%3A12%2C%22page%22%3A1%2C%22query%22%3A%7B%22bool%22%3A%7B%22should%22%3A%5B%7B%22match%22%3A%7B%22artwork_type_title%22%3A%22Print%22%7D%7D%2C%7B%22match%22%3A%7B%22artwork_type_title%22%3A%22Costume+and+Accessories%22%7D%7D%5D%2C%22minimum_should_match%22%3A1%7D%7D%7D',
      { referrerPolicy: 'no-referrer' }
    );

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://api.artic.edu/api/v1/artworks?ids=122232%2C2344%2C20392%2C154136%2C86421%2C8585%2C74065%2C182567%2C12380%2C23468%2C186425%2C9512&fields=id%2Ctitle%2Cimage_id%2Cartist_title%2Cthumbnail%2Cartist_id%2Cartwork_type_title',
      { referrerPolicy: 'no-referrer' }
    );
  });

  it('should handle no results from initial collections search', async () => {
    (fetch as jest.Mock).mockImplementation(() => {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            data: [],
            pagination: {
              total: 0,
              limit: 12,
              offset: 0,
              total_pages: 0,
              current_page: 1,
            },
          }),
      });
    });

    const { result } = renderHook(() => useArtworkSearch('super mario 64'), {
      wrapper: createWrapper(),
    });

    expect(fetch).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data).toStrictEqual({
        data: [],
        pagination: {
          total: 0,
          limit: 12,
          offset: 0,
          total_pages: 0,
          current_page: 1,
        },
      });
    });
  });

  it('returns error state when the API request fails', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('API error'));

    const { result } = renderHook(() => useArtworkSearch('error-test'), {
      wrapper: createWrapper(),
    });
    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
  });

  it('returns error state and skips the artwork fetch when the search response is not ok', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: false,
      status: 503,
      json: () => Promise.resolve(mockCollectionsResponse),
    });

    const { result } = renderHook(() => useArtworkSearch('monet'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('returns error state when the artwork response is not ok', async () => {
    (fetch as jest.Mock).mockImplementation((url: string) =>
      Promise.resolve(
        url.includes('/search')
          ? { ok: true, json: () => Promise.resolve(mockCollectionsResponse) }
          : { ok: false, status: 500, json: () => Promise.resolve({}) }
      )
    );

    const { result } = renderHook(() => useArtworkSearch('monet'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('should not enable query if search term is empty', () => {
    const { result } = renderHook(() => useArtworkSearch(''), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
    expect(result.current.fetchStatus).toBe('idle');
    expect(result.current.data).toBeUndefined();
  });
});
