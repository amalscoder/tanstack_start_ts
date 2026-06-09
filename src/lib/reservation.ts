import type { Reservation, ReservationFormData } from "@/types/reservation";

const STORAGE_KEY = "syrian_house_reservations";

export function getReservations(): Reservation[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function addReservation(formData: ReservationFormData): Reservation {
  const reservation: Reservation = {
    id: generateId(),
    ...formData,
    createdAt: new Date().toISOString(),
  };

  const reservations = getReservations();
  reservations.push(reservation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));

  return reservation;
}

export function deleteReservation(id: string): void {
  const reservations = getReservations();
  const filtered = reservations.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

export function getAvailableTimeSlots(date: string): string[] {
  const reservations = getReservations();
  const dateReservations = reservations.filter((r) => r.date === date);

  const allSlots = generateTimeSlots();
  const bookedSlots = new Set(dateReservations.map((r) => r.time));

  return allSlots.filter((slot) => !bookedSlots.has(slot));
}

export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  const openingTime = 17; // 5 PM
  const closingTime = 23; // 11 PM

  for (let hour = openingTime; hour < closingTime; hour++) {
    slots.push(`${String(hour).padStart(2, "0")}:00`);
    slots.push(`${String(hour).padStart(2, "0")}:30`);
  }

  return slots;
}

export function isValidReservationDate(date: string): boolean {
  const selected = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selected < today) return false;

  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 3);

  return selected <= maxDate;
}

export function getMinDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split("T")[0];
}

export function getMaxDate(): string {
  const date = new Date();
  date.setMonth(date.getMonth() + 3);
  return date.toISOString().split("T")[0];
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function formatReservationTime(date: string, time: string): string {
  const dateObj = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  };
  return `${dateObj.toLocaleDateString("en-US", options)} at ${time}`;
}