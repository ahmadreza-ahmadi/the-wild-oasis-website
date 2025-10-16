'use client';

import { createContext, Dispatch, SetStateAction, use, useState } from 'react';
import { DateRange } from 'react-day-picker';

type Range = DateRange | undefined;

interface ReservationContext {
  range: Range;
  setRange: Dispatch<SetStateAction<Range>>;
  resetRange: () => void;
}

const ReservationContext = createContext<ReservationContext | null>(null);

const INITIAL_RANGE = {
  from: undefined,
  to: undefined,
};

function ReservationProvider({ children }: { children: React.ReactNode }) {
  const [range, setRange] = useState<Range>(INITIAL_RANGE);

  const resetRange = () => setRange(INITIAL_RANGE);

  return (
    <ReservationContext value={{ range, setRange, resetRange }}>
      {children}
    </ReservationContext>
  );
}

function useReservation() {
  const context = use(ReservationContext);
  if (context === null)
    throw new Error('useReservation must be used inside its provider');
  return context;
}

export { ReservationProvider, useReservation };
