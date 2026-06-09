import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import type { ReservationFormData } from "@/types/reservation";
import {
  addReservation,
  getAvailableTimeSlots,
  getMinDate,
  getMaxDate,
  formatReservationTime,
} from "@/lib/reservation";

const reservationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[0-9\s\-+()]+$/, "Invalid phone number"),
  date: z.string().refine((date) => {
    const d = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today;
  }, "Date must be in the future"),
  time: z.string(),
  guests: z.coerce
    .number()
    .min(1, "At least 1 guest")
    .max(12, "Maximum 12 guests"),
  boothType: z.enum(["open", "family"]),
  preferences: z.string().optional(),
  dietaryRestrictions: z.array(z.string()).optional(),
});

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [selectedDate, setSelectedDate] = useState("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const dateValue = watch("date");

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setSelectedDate(newDate);
    if (newDate) {
      const slots = getAvailableTimeSlots(newDate);
      setAvailableSlots(slots);
    }
  };

  const onSubmit = (data: ReservationFormData) => {
    try {
      const reservation = addReservation(data);
      const formattedTime = formatReservationTime(data.date, data.time);

      toast.success(
        `Reservation confirmed! We'll see you on ${formattedTime}. A confirmation email has been sent to ${data.email}.`,
        {
          duration: 5000,
        }
      );

      reset();
      setSelectedDate("");
      setAvailableSlots([]);
      onClose();
    } catch (error) {
      toast.error("Failed to create reservation. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border p-6 flex items-center justify-between">
          <h2 className="font-display text-2xl">Reserve your table</h2>
          <button
            onClick={onClose}
            className="text-2xl text-foreground/50 hover:text-foreground transition"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          {/* Name & Email */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <input
                {...register("name")}
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass"
              />
              {errors.name && (
                <p className="text-destructive text-xs mt-1">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                {...register("email")}
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass"
              />
              {errors.email && (
                <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Phone & Guests */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Phone *</label>
              <input
                {...register("phone")}
                type="tel"
                placeholder="0121 448 5575"
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass"
              />
              {errors.phone && (
                <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Number of guests *</label>
              <input
                {...register("guests")}
                type="number"
                min="1"
                max="12"
                placeholder="2"
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass"
              />
              {errors.guests && (
                <p className="text-destructive text-xs mt-1">{errors.guests.message}</p>
              )}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Date *</label>
              <input
                {...register("date")}
                type="date"
                min={getMinDate()}
                max={getMaxDate()}
                onChange={handleDateChange}
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass"
              />
              {errors.date && (
                <p className="text-destructive text-xs mt-1">{errors.date.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Time *</label>
              <select
                {...register("time")}
                disabled={!selectedDate}
                className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">
                  {selectedDate ? "Select a time" : "Choose a date first"}
                </option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="text-destructive text-xs mt-1">{errors.time.message}</p>
              )}
            </div>
          </div>

          {/* Booth Type */}
          <div>
            <label className="block text-sm font-medium mb-3">Seating preference *</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  {...register("boothType")}
                  type="radio"
                  value="open"
                  className="w-4 h-4 accent-brass"
                />
                <span className="text-sm">
                  Open table
                  <span className="block text-xs text-foreground/60">
                    Enjoy the atmosphere with other guests
                  </span>
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  {...register("boothType")}
                  type="radio"
                  value="family"
                  className="w-4 h-4 accent-brass"
                />
                <span className="text-sm">
                  Private family booth
                  <span className="block text-xs text-foreground/60">
                    More intimate setting (additional charge may apply)
                  </span>
                </span>
              </label>
            </div>
            {errors.boothType && (
              <p className="text-destructive text-xs mt-1">{errors.boothType.message}</p>
            )}
          </div>

          {/* Dietary Restrictions */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Dietary restrictions (optional)
            </label>
            <div className="space-y-2">
              {[
                { id: "vegetarian", label: "Vegetarian" },
                { id: "vegan", label: "Vegan" },
                { id: "glutenfree", label: "Gluten-free" },
                { id: "halal", label: "Halal" },
                { id: "allergies", label: "Allergies" },
              ].map((option) => (
                <label key={option.id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    value={option.id}
                    {...register("dietaryRestrictions")}
                    className="w-4 h-4 rounded accent-brass"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Special requests (optional)
            </label>
            <textarea
              {...register("preferences")}
              placeholder="Birthday celebration, special occasion, seating preferences, etc."
              rows={3}
              className="w-full px-4 py-2 border border-border rounded bg-background focus:outline-none focus:ring-2 focus:ring-brass resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-border rounded text-foreground hover:bg-secondary transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-brass text-ink rounded font-medium hover:bg-brass/90 transition"
            >
              Confirm Reservation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}