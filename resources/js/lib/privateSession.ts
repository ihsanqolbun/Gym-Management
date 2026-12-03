import type { PrivateSession } from '@/types';

export const CANCELLATION_WINDOW_HOURS = 4;

// waktu mulai sesi sebagai momen absolut, dibaca WIB (+07:00), sama kayak startsAt() di backend
function startsAt(session: PrivateSession): Date {
  return new Date(
    `${session.session_date.slice(0, 10)}T${session.start_time.slice(0, 5)}:00+07:00`,
  );
}

// BARU: sesi masih requested/approved tapi waktu mulainya sudah lewat
export function isPrivateSessionExpired(session: PrivateSession): boolean {
  if (session.status !== 'requested' && session.status !== 'approved') {
    return false;
  }
  return Date.now() >= startsAt(session).getTime();
}

// BARU: status yang ditampilkan di badge (expired cuma tampilan, bukan status DB)
export function getDisplayStatus(session: PrivateSession): PrivateSession['status'] | 'expired' {
  return isPrivateSessionExpired(session) ? 'expired' : session.status;
}

function isWithinCancellationWindow(session: PrivateSession): boolean { // BERUBAH: pakai startsAt()
  return startsAt(session).getTime() - Date.now() >= CANCELLATION_WINDOW_HOURS * 60 * 60 * 1000;
}

export function canCancelPrivateSession(
  session: PrivateSession,
  role: string | null,
  userId: number | undefined,
): boolean {
  // hanya requested/approved yang masih bisa dibatalin
  if (session.status !== 'requested' && session.status !== 'approved') {
    return false;
  }

  // BARU: sesi lampau terkunci untuk semua role, termasuk admin (sama kayak backend)
  if (isPrivateSessionExpired(session)) {
    return false;
  }

  if (role === 'admin' || role === 'developer') {
    return true;
  }

  if (role === 'member') {
    return session.user?.id === userId && isWithinCancellationWindow(session);
  }

  return false;
}