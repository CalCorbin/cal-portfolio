import { useQuery } from '@tanstack/react-query';

import API_URLS from '../constants/apiUrls';
import fetchJson from './fetchJson';

import type { ArtworkTypesResponse } from '../components/ChicagoArt/types/ArticApi';

const useArtworkTypes = () => {
  const { ARTIC_BASE_PATH } = API_URLS;

  return useQuery({
    queryKey: ['artworkTypes'],
    queryFn: async () => {
      const url = new URL(`${ARTIC_BASE_PATH}/api/v1/artwork-types`);
      url.searchParams.set('fields', 'title');
      const artworkTypes = (await fetchJson(
        url.toString()
      )) as ArtworkTypesResponse;
      return artworkTypes.data.map((item: { title: string }) => item.title);
    },
  });
};

export default useArtworkTypes;
