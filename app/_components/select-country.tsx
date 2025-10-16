import { ComponentProps } from 'react';
import { getCountriesService } from '../_services/countries';
import { Tables } from '../_types/database';

// Let's imagine your colleague already built this component 😃

interface SelectCountryProps extends ComponentProps<'select'> {
  defaultCountry: Tables<'guests'>['nationality'];
}

async function SelectCountry({ defaultCountry, ...rest }: SelectCountryProps) {
  const countries = await getCountriesService();
  const flag =
    countries.find((country) => country.name === defaultCountry)?.flag ?? '';

  return (
    <select
      // Here we use a trick to encode BOTH the country name and the flag into the value. Then we split them up again later in the server action
      defaultValue={`${defaultCountry}%${flag}`}
      {...rest}
    >
      <option value="">Select country...</option>
      {countries.map((c) => (
        <option key={c.name} value={`${c.name}%${c.flag}`}>
          {c.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
