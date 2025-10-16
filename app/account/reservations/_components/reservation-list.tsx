'use client';

import { useOptimistic } from 'react';
import { deleteBookingAction } from '@/app/_lib/actions';
import { getBookingsService } from '@/app/_services/bookings';
import { Tables } from '@/app/_types/database';
import ReservationCard from './reservation-card';

interface ReservationListProps {
  bookings: Awaited<ReturnType<typeof getBookingsService>>;
}

function ReservationList({ bookings }: ReservationListProps) {
  const [optimisticBookings, deleteOptimisticBooking] = useOptimistic(
    bookings,
    (bookings, bookingIdToDelete: Tables<'bookings'>['id']) =>
      bookings.filter((booking) => booking.id !== bookingIdToDelete)
  );

  async function handleDelete(id: Tables<'bookings'>['id']) {
    deleteOptimisticBooking(id);
    await deleteBookingAction(id);
  }

  return (
    <ul className="space-y-6">
      {optimisticBookings.map((booking) => (
        <ReservationCard
          booking={booking}
          key={booking.id}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}

export default ReservationList;
