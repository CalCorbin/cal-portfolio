import type { ArtProps } from './ArticApi';

export interface QueryResults {
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  data: {
    data?: ArtProps[];
    pagination?: {
      total_pages: number;
      total: number;
    };
  };
}
