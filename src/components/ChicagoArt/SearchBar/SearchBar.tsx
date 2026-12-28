'use client';

import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRouter } from 'next/navigation';

import styles from './SearchBar.module.css';

import type { SearchBarProps } from '../types/SearchBarProps';
import type { SubmitEvent } from 'react';

export const SEARCH_RESULTS_PATH = '/chicago-art/search';

const SearchBar = ({
  searchPath = SEARCH_RESULTS_PATH,
  query = '',
}: SearchBarProps) => {
  const router = useRouter();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const searchTerm = new FormData(e.currentTarget).get('search');
    if (typeof searchTerm === 'string' && searchTerm.trim()) {
      router.push(`${searchPath}?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.searchForm}
      data-testid="search-form"
    >
      <FontAwesomeIcon icon={faSearch} className={styles.searchIcon} />
      <input
        key={query}
        id="search"
        type="text"
        data-testid="search-input"
        name="search"
        placeholder="Search artworks"
        aria-label="Enter a search term"
        defaultValue={query}
      />
      <button
        type="submit"
        data-testid="search-button"
        className={styles.searchButton}
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
