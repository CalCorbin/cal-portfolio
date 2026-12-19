import { useQuery } from '@tanstack/react-query';

import API_URLS from '../constants/apiUrls';
import fetchJson from './fetchJson';

import type {
  ArtworkResponse,
  CollectionResponse,
} from '../components/ChicagoArt/types/ArticApi';
import type { SearchParamQuery } from '../components/ChicagoArt/types/SearchParamQuery';

const useArtworkSearch = (
  query: string,
  page = 1,
  selectedFilters: string[] = []
) => {
  const { ARTIC_BASE_PATH, ARTIC_ARTWORKS } = API_URLS;
  const pageSize = 12;

  return useQuery({
    queryKey: ['artworks', query, page, selectedFilters],
    queryFn: async () => {
      const searchUrl = new URL(`${ARTIC_BASE_PATH}${ARTIC_ARTWORKS}/search`);
      let params: SearchParamQuery = {
        q: query,
        fields: ['id'],
        limit: pageSize,
        page,
      };
      if (selectedFilters.length > 0) {
        params = {
          ...params,
          query: {
            bool: {
              should: selectedFilters.map((filter) => ({
                match: {
                  artwork_type_title: filter,
                },
              })),
              minimum_should_match: 1,
            },
          },
        };
      }

      searchUrl.searchParams.set('params', JSON.stringify(params));

      const { data: collectionData, pagination } = (await fetchJson(
        searchUrl.toString()
      )) as CollectionResponse;

      if (!collectionData.length) return { data: [], pagination };

      const ids = collectionData
        .map((item: { id: number }) => item.id)
        .join(',');

      const artworkUrl = new URL(`${ARTIC_BASE_PATH}${ARTIC_ARTWORKS}`);
      artworkUrl.searchParams.set('ids', ids);
      artworkUrl.searchParams.set(
        'fields',
        'id,title,image_id,artist_title,thumbnail,artist_id,artwork_type_title'
      );
      const { data } = (await fetchJson(
        artworkUrl.toString()
      )) as ArtworkResponse;

      return { data, pagination };
    },
    enabled: !!query,
  });
};

export default useArtworkSearch;
