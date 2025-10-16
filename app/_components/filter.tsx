'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export interface FilterProps {
  name: string;
  options: Array<{
    value: string;
    label: string;
  }>;
}

function Filter({ name, options }: FilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (newValue: string) => {
    const params = new URLSearchParams(searchParams);
    newValue ? params.set(name, newValue) : params.delete(name);
    router.replace(`?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="border border-primary-800 flex">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => handleFilterChange(option.value)}
          className={`px-5 py-2 ${option.value === (searchParams.get(name) || '') ? 'bg-primary-600 text-primary-50' : 'hover:bg-primary-700'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default Filter;
