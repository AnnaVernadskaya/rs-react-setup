import { useState, type SubmitEvent } from 'react';
import type { Units } from '../types/weather';

type SearchBarProps = {
  onSearch: (city: string, units: Units) => void;
};

export function SearchBar(props: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCity = city.trim();

    if (trimmedCity === '') {
      return;
    }

    props.onSearch(trimmedCity, units);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="city">City</label>

      <input
        id="city"
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <select
        value={units}
        onChange={(event) => {
          const value = event.target.value;

          if (value === 'metric' || value === 'imperial') {
            setUnits(value);
          }
        }}
      >
        <option value="metric">Celsius</option>
        <option value="imperial">Fahrenheit</option>
      </select>

      <button disabled={city.trim() === ''} type="submit">
        Search
      </button>
    </form>
  );
}
