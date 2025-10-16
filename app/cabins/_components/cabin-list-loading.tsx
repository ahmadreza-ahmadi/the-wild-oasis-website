import Spinner from '@/app/_components/spinner';

export default function CabinListLoading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p className="text-xl text-primary-200">Loading cabins data...</p>
    </div>
  );
}
