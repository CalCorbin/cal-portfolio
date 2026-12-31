import { useQuery } from '@tanstack/react-query';

import API_URLS from '../constants/apiUrls';
import { parseArtworkTypeTitles } from './articJson';
import fetchJson from './fetchJson';

const useArtworkTypes = () => {
  const { ARTIC_BASE_PATH } = API_URLS;

  return useQuery({
    queryKey: ['artworkTypes'],
    queryFn: async () => {
      const url = new URL(`${ARTIC_BASE_PATH}/api/v1/artwork-types`);
      url.searchParams.set('fields', 'title');
      return fetchJson(url.toString(), parseArtworkTypeTitles);
    },
  });
};

export default useArtworkTypes;
