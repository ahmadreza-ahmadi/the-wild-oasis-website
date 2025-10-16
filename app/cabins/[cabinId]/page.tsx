import { Suspense } from 'react';
import Spinner from '@/app/_components/spinner';
import { getCabinService, getCabinsService } from '@/app/_services/cabins';
import Cabin from './_components/cabin';
import Reservation from './_components/reservation';

type Params = Promise<{
  cabinId: string;
}>;

export async function generateMetadata({ params }: { params: Params }) {
  const { name } = await getCabinService(Number((await params).cabinId));

  return {
    title: `Cabin ${name}`,
  };
}

export const generateStaticParams = async () =>
  (await getCabinsService()).map((cabin) => ({ cabinId: String(cabin.id) }));

export default async function Page({ params }: { params: Params }) {
  const cabin = await getCabinService(Number((await params).cabinId));

  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />

      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve cabin {cabin.name} today. Pay on arrival.
        </h2>

        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
