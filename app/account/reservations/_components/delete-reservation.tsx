'use client';

import { TrashIcon } from '@heroicons/react/24/solid';
import { useTransition } from 'react';
import SpinnerMini from '@/app/_components/spinner-mini';
import { deleteBookingAction } from '@/app/_lib/actions';
import { Tables } from '@/app/_types/database';

type DeleteReservationProps = {
  bookingId: Tables<'bookings'>['id'];
  onDelete: (id: Tables<'bookings'>['id']) => void;
};

function DeleteReservation({ bookingId, onDelete }: DeleteReservationProps) {
  function handleDelete() {
    if (confirm('Are you sure you want to delete this reservation?'))
      onDelete(bookingId);
  }

  return (
    <button
      onClick={handleDelete}
      className="group flex items-center justify-center gap-2 uppercase text-xs font-bold text-primary-300 flex-grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
    >
      <TrashIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
      <span className="mt-1">Delete</span>
    </button>
  );
}

export default DeleteReservation;
