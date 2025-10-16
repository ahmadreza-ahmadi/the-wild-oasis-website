import Spinner from '@/app/_components/spinner';

export default function Loading() {
  return (
    <div className="grid items-center justify-center">
      <Spinner />
      <p>Loading the cabin data...</p>
    </div>
  );
}
