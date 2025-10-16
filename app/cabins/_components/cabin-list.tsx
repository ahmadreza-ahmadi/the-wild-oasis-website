import { unstable_noStore as noStore } from 'next/cache';
import { getCabinsService } from '@/app/_services/cabins';
import CabinCard from './cabin-card';

interface CabinListProps {
  capacityFilter: string;
}

async function CabinList({ capacityFilter }: CabinListProps) {
  noStore();

  const cabins = await getCabinsService({
    filter: { capacity: capacityFilter },
  });

  if (cabins.length === 0) return;

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {cabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
