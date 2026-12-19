import type React from 'react';

export interface ChipProps {
  label: string;
  selectedFilters: string[];
  setSelectedFilters: React.Dispatch<React.SetStateAction<string[]>>;
}
