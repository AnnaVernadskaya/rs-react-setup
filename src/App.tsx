import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import type { Units, SearchParams } from './types/weather';

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);

  function handleSearch(city: string, units: Units) {
    setSearchParams({ city, units });
  }

  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <SearchBar onSearch={handleSearch} />

      {searchParams !== null && (
        <p>
          City: {searchParams.city}, Units: {searchParams.units}
        </p>
      )}
    </main>
  );
}
