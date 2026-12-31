import { Suspense } from 'react';

import SearchResults from '../../../components/ChicagoArt/SearchResults/SearchResults';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chicago Art Search | Cal Corbin',
  description:
    'Search results from the Chicago Art Institute public collection',
  robots: { index: false },
};

const SearchResultsPage = () => (
  <Suspense>
    <SearchResults />
  </Suspense>
);

export default SearchResultsPage;
