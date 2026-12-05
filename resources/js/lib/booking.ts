import type { Booking } from '@/types';

// BARU: hari ini dalam WIB (format YYYY-MM-DD), pola yang sama dengan upcomingDates di Booking/Create
function todayWib(): string {
  return new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

// BARU: masih 'booked' tapi tanggalnya sudah lewat (WIB). Sama dengan isMissed() di backend.
export function isBookingMissed(booking: Booking): boolean {
  return booking.status === 'booked' && booking.booking_date.slice(0, 10) < todayWib();
}

// BARU: status untuk badge. 'missed' cuma tampilan, bukan status di DB.
export function getDisplayBookingStatus(booking: Booking): Booking['status'] | 'missed' {
  return isBookingMissed(booking) ? 'missed' : booking.status;
}

export function canCancelBooking(booking: Booking, role: string | null): boolean {
  if (booking.status !== 'booked') {
    return false;
  }

  // BARU: booking lampau terkunci untuk semua role, termasuk admin (sama kayak backend)
  if (isBookingMissed(booking)) {
    return false;
  }

  if (role === 'owner') {
    return false;
  }

  if (role === 'admin' || role === 'developer') {
    return true;
  }

  // member (atau role lain yang nggak dikenal): tetap kena window 4 jam
  const schedule = booking.class_schedule;
  if (!schedule) {
    return false;
  }

  const datePart = booking.booking_date.slice(0, 10);
  const classStart = new Date(`${datePart}T${schedule.start_time.slice(0, 5)}:00+07:00`);

  const diffHours = (classStart.getTime() - Date.now()) / (1000 * 60 * 60);

  return diffHours >= 4;
}