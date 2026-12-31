import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';

import { mockArtworkTypesResponse } from './testData';
import useArtworkTypes from './useArtworkTypes';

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

describe('useArtworkTypes hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches artwork data with the provided search term', async () => {
    (fetch as jest.Mock).mockImplementation(() => {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockArtworkTypesResponse),
      });
    });

    const { result } = renderHook(() => useArtworkTypes(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    const mockResultData = [
      'Painting',
      'Vessel',
      'Basketry',
      'Miniature room',
      'Model',
      'Architectural fragment',
      'Print',
      'Performance Arts',
      'Installation',
      'Mixed Media',
      'Drawing and Watercolor',
      'Costume and Accessories',
    ];
    expect(result.current.data).toEqual(mockResultData);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenNthCalledWith(
      1,
      'https://api.artic.edu/api/v1/artwork-types?fields=title',
      { referrerPolicy: 'no-referrer' }
    );
  });
});
