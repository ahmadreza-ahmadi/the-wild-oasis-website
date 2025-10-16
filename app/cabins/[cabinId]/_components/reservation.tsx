import DateSelector from '@/app/_components/date-selector';
import { auth } from '@/app/_lib/next-auth';
import { getBookedDatesByCabinIdService } from '@/app/_services/bookings';
import { getSettingsService } from '@/app/_services/settings';
import { Tables } from '@/app/_types/database';
import LoginMessage from './login-message';
import ReservationForm from './reservation-form';

async function Reservation({ cabin }: { cabin: Tables<'cabins'> }) {
  const [settings, bookedDates] = await Promise.all([
    getSettingsService(),
    getBookedDatesByCabinIdService(cabin.id),
  ]);
  const user = (await auth())?.user;

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-[400px]">
      <DateSelector
        cabin={cabin}
        settings={settings}
        bookedDates={bookedDates}
      />
      {user ? <ReservationForm user={user} cabin={cabin} /> : <LoginMessage />}
    </div>
  );
}

export default Reservation;
