'use client';

import { SearchInput } from '@/components/ui/search-input';
import { FilterTabs } from '@/components/ui/filter-tabs';
import { type FilterType } from '@/types/policy';

const FILTER_OPTIONS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
];

type Props = {
  search: string;
  filter: FilterType;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: FilterType) => void;
};

export function PolicyToolbar({ search, filter, onSearchChange, onFilterChange }: Props) {
  return (
    <div className="flex items-center gap-3 flex-wrap bg-white border border-gray-200 rounded-lg px-5 py-4 mb-4">
      <SearchInput
        id="policy-search"
        value={search}
        onChange={onSearchChange}
        placeholder="Search by code or title..."
      />
      <FilterTabs
        options={FILTER_OPTIONS}
        value={filter}
        onChange={onFilterChange}
        idPrefix="filter"
      />
    </div>
  );
}
