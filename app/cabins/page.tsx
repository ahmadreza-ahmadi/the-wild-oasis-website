import { SearchParams } from 'next/dist/server/request/search-params';
import { Suspense } from 'react';
import Filter, { FilterProps } from '@/app/_components/filter';
import CabinList from './_components/cabin-list';
import CabinListLoading from './_components/cabin-list-loading';
import ReservationReminder from './_components/reservation-reminder';

export const metadata = {
  title: 'Cabins',
};

const CAPACITY_FILTER_OPTIONS = [
  { label: 'All cabins', value: '' },
  { label: '1-3 guests', value: 'small' },
  { label: '4-7 guests', value: 'medium' },
  { label: '8-12 guests', value: 'large' },
] satisfies FilterProps['options'];

// export const revalidate = 3600;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { capacity } = await searchParams;

  const capacityFilter =
    capacity && typeof capacity === 'string' ? capacity : 'all';

  return (
    <div>
      <h1 className="text-4xl mb-5 text-accent-400 font-medium">
        Our Luxury Cabins
      </h1>
      <p className="text-primary-200 text-lg mb-10">
        Cozy yet luxurious cabins, located right in the heart of the Italian
        Dolomites. Imagine waking up to beautiful mountain views, spending your
        days exploring the dark forests around, or just relaxing in your private
        hot tub under the stars. Enjoy nature's beauty in your own little home
        away from home. The perfect spot for a peaceful, calm vacation. Welcome
        to paradise.
      </p>

      <div className="flex justify-end mb-8">
        <Filter name="capacity" options={CAPACITY_FILTER_OPTIONS} />
      </div>

      <Suspense fallback={<CabinListLoading />} key={capacityFilter}>
        <CabinList capacityFilter={capacityFilter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
