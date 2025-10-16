'use client';

import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from 'date-fns';
import { DateRange, DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { useReservation } from '../_contexts/reservation-context';
import { getBookedDatesByCabinIdService } from '../_services/bookings';
import { getSettingsService } from '../_services/settings';
import { Tables } from '../_types/database';

function isAlreadyBooked(range: DateRange | undefined, datesArr: Date[]) {
  const from = range?.from;
  const to = range?.to;
  return (
    from &&
    to &&
    datesArr.some((date) => isWithinInterval(date, { start: from, end: to }))
  );
}

interface DateSelectorProps {
  cabin: Tables<'cabins'>;
  bookedDates: Awaited<ReturnType<typeof getBookedDatesByCabinIdService>>;
  settings: Awaited<ReturnType<typeof getSettingsService>>;
}

function DateSelector({
  cabin: { regularPrice, discount },
  settings: { minBookingLength, maxBookingLength },
  bookedDates,
}: DateSelectorProps) {
  const { range, setRange, resetRange } = useReservation();

  const displayRange = isAlreadyBooked(range, bookedDates) ? undefined : range;

  const numNights =
    displayRange?.from && displayRange.to
      ? differenceInDays(displayRange?.to, displayRange?.from)
      : 0;
  const cabinPrice = numNights * (regularPrice - discount);

  return (
    <div className="flex flex-col justify-between">
      <DayPicker
        className="pt-12 place-self-center"
        mode="range"
        min={minBookingLength + 1}
        max={maxBookingLength}
        fromMonth={new Date()}
        fromDate={new Date()}
        toYear={new Date().getFullYear() + 5}
        captionLayout="dropdown"
        numberOfMonths={2}
        selected={displayRange}
        onSelect={setRange}
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
      />

      <div className="flex items-center justify-between px-8 bg-accent-500 text-primary-800 h-[72px]">
        <div className="flex items-baseline gap-6">
          <p className="flex gap-2 items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-2xl">${regularPrice - discount}</span>
                <span className="line-through font-semibold text-primary-700">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-2xl">${regularPrice}</span>
            )}
            <span className="">/night</span>
          </p>
          {numNights ? (
            <>
              <p className="bg-accent-600 px-3 py-2 text-2xl">
                <span>&times;</span> <span>{numNights}</span>
              </p>
              <p>
                <span className="text-lg font-bold uppercase">Total</span>{' '}
                <span className="text-2xl font-semibold">${cabinPrice}</span>
              </p>
            </>
          ) : null}
        </div>

        {range?.from || range?.to ? (
          <button
            className="border border-primary-800 py-2 px-4 text-sm font-semibold"
            onClick={resetRange}
          >
            Clear
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default DateSelector;
