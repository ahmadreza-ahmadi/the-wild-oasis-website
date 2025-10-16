'use server';

import { Session } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  getBookingsService,
  updateBookingService,
  deleteBookingService,
  createBookingService,
} from '../_services/bookings';
import { updateGuestService } from '../_services/guests';
import { Tables, TablesInsert } from '../_types/database';
import { auth, signIn, signOut } from './next-auth';

// Auth
function assertUserIsAuthenticated(
  session: Session | null
): asserts session is Session {
  if (!session) throw new Error('You must be logged in');
}

export async function signInAction() {
  await signIn('google', {
    redirectTo: '/account',
  });
}

export async function signOutAction() {
  await signOut({ redirectTo: '/' });
}

// Guests
export async function updateGuestAction(formData: FormData) {
  const session = await auth();
  assertUserIsAuthenticated(session);

  const nationalID = formData.get('nationalID')?.toString() || '';
  const [nationality, countryFlag] = formData
    .get('nationality')!
    .toString()
    .split('%');

  if (nationalID && !/^[a-zA-Z0-9]{6,12}$/.test(nationalID))
    throw new Error('Please provide a valid national ID');

  await updateGuestService(+session.user?.id!, {
    nationalID,
    nationality,
    countryFlag,
  });

  revalidatePath('/account/profile');
}

// Bookings
export async function updateBookingAction(formData: FormData) {
  const session = await auth();
  assertUserIsAuthenticated(session);

  const bookingId = +formData.get('bookingId')!;
  const numGuests = +formData.get('numGuests')!;
  const observations = formData.get('observations')!.toString();

  const guestBookings = await getBookingsService(Number(session.user!.id!));
  const guestBookingIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingIds.includes(bookingId))
    throw new Error('You are not allowed to edit this booking');

  await updateBookingService(bookingId, {
    numGuests,
    observations,
  });

  redirect('/account/reservations');
}

export async function deleteBookingAction(bookingId: Tables<'bookings'>['id']) {
  const session = await auth();
  assertUserIsAuthenticated(session);

  const guestBookings = await getBookingsService(Number(session.user!.id!));
  const guestBookingIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingIds.includes(bookingId))
    throw new Error('You are not allowed to delete this booking');

  await deleteBookingService(bookingId);
  revalidatePath('/account/reservations');
}

type RangeDependantBookingData = Pick<
  Tables<'bookings'>,
  'cabinPrice' | 'cabinId' | 'numNights'
> &
  Partial<Pick<Tables<'bookings'>, 'startDate' | 'endDate'>>;

function assertRangeIsSpecified(
  rangeDependantBookingData: RangeDependantBookingData
): asserts rangeDependantBookingData is Required<RangeDependantBookingData> {
  if (
    !rangeDependantBookingData.startDate ||
    !rangeDependantBookingData.endDate
  )
    throw new Error('Please mark the reservation dates first');
}

export async function createBookingAction(
  rangeDependantBookingData: RangeDependantBookingData,
  formData: FormData
) {
  const session = await auth();
  assertUserIsAuthenticated(session);

  assertRangeIsSpecified(rangeDependantBookingData);

  const newBooking = {
    ...rangeDependantBookingData,
    guestId: Number(session.user?.id!),
    numGuests: Number(formData.get('numGuests')),
    observations: formData.get('observations')?.toString(),
    hasBreakfast: false,
    isPaid: false,
    status: 'unconfirmed',
    totalPrice: rangeDependantBookingData.cabinPrice,
  } satisfies TablesInsert<'bookings'>;

  await createBookingService(newBooking);

  revalidatePath(`/cabins/${rangeDependantBookingData.cabinId}`);
}
