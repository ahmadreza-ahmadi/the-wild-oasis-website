import { getBookedDatesByCabinIdService } from '@/app/_services/bookings';
import { getCabinService } from '@/app/_services/cabins';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ cabinId: string }> }
) {
  const cabinId = (await params).cabinId;

  try {
    const [cabin, bookedDates] = await Promise.all([
      getCabinService(+cabinId),
      getBookedDatesByCabinIdService(+cabinId),
    ]);
    return Response.json({ cabin, bookedDates });
  } catch {
    return Response.json({ message: 'Cabin not found' });
  }
}
