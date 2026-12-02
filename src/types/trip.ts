export interface TripEvent {
  id: string;
  dayNumber: number;
  title: string;
  locationName?: string;
  latitude?: number;
  longitude?: number;
  notes?: string;
  bookingReference?: string;
}

export interface TripExpense {
  id: string;
  category: 'transport' | 'accommodation' | 'food' | 'other';
  title: string;
  plannedAmount: number;
  actualAmount: number;
  currency: string;
}

export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  events: TripEvent[];
  expenses: TripExpense[];
}
