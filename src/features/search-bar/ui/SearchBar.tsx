import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import s from './SearchBar.module.css';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import DateRangePickerInput from '../../../shared/ui/DateRangePicker/DateRangePickerInput';
import { searchCities, type CityOption } from 'shared/api/geo/searchCities';
import { AsyncAutocomplete } from 'shared/ui/AsyncAutocomplete/AsyncAutocomplete/AsyncAutocomplete';
import { QuantityDropdown } from 'shared/ui/quantity-dropdown/QuantityDropdown';
import { SearchParams, setLastSearch } from 'entities/property/model/propertiesSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'app/store';

type SearchBarProps = {
  initialValues?: {
    city?: string;
    country?: string;
    startDate?: string;
    endDate?: string;
    guests?: number;
  };
};

export function SearchBar({ initialValues }: SearchBarProps = {}) {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  // Initialize from URL parameters if on search results page
  useEffect(() => {
    if (location.pathname === '/search') {
      const params = new URLSearchParams(location.search);
      const city = params.get('city');
      const country = params.get('country');
      const startDate = params.get('startDate');
      const endDate = params.get('endDate');
      const guests = params.get('guests');

      if (city || country) {
        setLocationQuery(`${city}, ${country}`);
        setSelectedCity({ city: city || '', country: country || '' });
      }
      if (startDate) setDates((prev) => ({ ...prev, startDate: new Date(startDate) }));
      if (endDate) setDates((prev) => ({ ...prev, endDate: new Date(endDate) }));
      if (guests) setGuests(Number(guests));
    }
  }, [location.pathname, location.search]);

  const [locationQuery, setLocationQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<{
    city: string;
    country: string;
  } | null>(null);
  const [guests, setGuests] = useState(1);
  const [dates, setDates] = useState<{
    startDate: Date | null;
    endDate: Date | null;
  }>({
    startDate: null,
    endDate: null,
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      city: selectedCity?.city || '',
      country: selectedCity?.country || '',
      startDate: dates.startDate?.toISOString() || '',
      endDate: dates.endDate?.toISOString() || '',
      guests: String(guests),
      page: '1', // Reset to first page on new search
    });
    dispatch(setLastSearch(params as SearchParams));
    navigate(`/search?${params.toString()}`);
  }

  return (
    <form className={s.row} onSubmit={onSubmit}>
      <AsyncAutocomplete<CityOption['value']>
        value={locationQuery}
        onValueChange={setLocationQuery}
        fetchOptions={searchCities}
        placeholder="City, Country"
        onOptionSelect={(option) => {
          setLocationQuery(option.label);
          setSelectedCity({
            city: option.value.city,
            country: option.value.country,
          });
          // if you submit later, use selectedCity.city / selectedCity.country
        }}
        label="Куда?"
      />
      <DateRangePickerInput
        value={dates}
        onChange={(r) => setDates(r)}
        className="my-dates"
        disabledDates={[]}
      />
      <div className={s.col}>
        <QuantityDropdown
          value={guests}
          onChange={setGuests}
          min={1}
          max={20}
          label="Guests"
          singularSuffix="guest"
          pluralSuffix="guests"
        />
      </div>
      <button className="btn btnPrimary" type="submit">
        Search
      </button>
    </form>
  );
}
