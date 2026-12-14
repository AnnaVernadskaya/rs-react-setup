import { useState, type SubmitEvent, type ChangeEvent } from 'react';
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

  function handleUnitsChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;

    if (value === 'metric' || value === 'imperial') {
      setUnits(value);
    }
  }
  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span>City</span>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
      </label>

      <label className="form-field">
        <span>Units</span>
        <select value={units} onChange={handleUnitsChange}>
          <option value="metric">Celsius (°C)</option>
          <option value="imperial">Fahrenheit (°F)</option>
        </select>
      </label>

      <button disabled={city.trim() === ''} type="submit">
        Search
      </button>
    </form>
  );
}
