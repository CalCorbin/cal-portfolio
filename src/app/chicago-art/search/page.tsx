import { Suspense } from 'react';

import SearchResults from '../../../components/ChicagoArt/SearchResults/SearchResults';

const SearchResultsPage = () => (
  <Suspense>
    <SearchResults />
  </Suspense>
);

export default SearchResultsPage;
