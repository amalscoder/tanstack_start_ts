export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  preferences?: string;
  boothType: 'open' | 'family';
  dietaryRestrictions?: string[];
  createdAt: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  boothType: 'open' | 'family';
  preferences?: string;
  dietaryRestrictions?: string[];
}