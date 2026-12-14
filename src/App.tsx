import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { Units, SearchParams } from './types/weather';

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);

  function handleSearch(city: string, units: Units) {
    setSearchParams({ city, units });
  }

  return (
    <div className="app">
      <Header />

      <main className="main">
        <div className="dashboard">
          <section className="search-section">
            <h2>Search for a city</h2>
            <SearchBar onSearch={handleSearch} />
          </section>

          <section className="results-section">
            <h2>Current weather</h2>

            {searchParams === null ? (
              <p className="search-hint">Search for a city to see its current weather.</p>
            ) : (
              <div className="weather-card">
                <p>
                  City: {searchParams.city}, Units: {searchParams.units}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
