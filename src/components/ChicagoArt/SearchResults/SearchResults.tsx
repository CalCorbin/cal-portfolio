'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';

import useArtworkSearch from '../../../hooks/useArtworkSearch';
import FilterChips from '../FilterChips/FilterChips';
import NavBar from '../NavBar/NavBar';
import Pagination from '../Pagination/Pagination';
import ErrorResults from './ErrorResults/ErrorResults';
import ResultCards from './ResultCards/ResultCards';
import styles from './SearchResults.module.css';

import type { Dispatch, SetStateAction } from 'react';

const SearchResults = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const page = Number(searchParams.get('page')) || 1;
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const router = useRouter();

  const { data, isLoading, isFetching, isError } = useArtworkSearch(
    query,
    page,
    selectedFilters
  );

  const changeFilters: Dispatch<SetStateAction<string[]>> = (update) => {
    setSelectedFilters(update);
    if (page === 1) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', '1');
    router.push(`?${params.toString()}`);
  };

  if (isError) return <ErrorResults />;

  return (
    <div data-testid="chicago-art">
      <NavBar query={query} />
      <FilterChips
        selectedFilters={selectedFilters}
        setSelectedFilters={changeFilters}
      />
      <div className={styles.resultContainer}>
        <ResultCards
          art={data?.data ?? []}
          isLoading={isLoading || isFetching}
        />
      </div>
      <Pagination page={page} pagination={data?.pagination} />
    </div>
  );
};

export default SearchResults;
