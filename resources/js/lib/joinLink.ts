import type { User } from '@/types';

// Tujuan tombol "Join" tergantung siapa yang lihat:
// guest daftar akun, member langsung beli membership, staff ke dashboard.
export function joinHref(user: User | null | undefined): string {
  if (!user) {
    return '/register';
  }
  if (user.role === 'member') {
    return '/memberships/create';
  }
  return '/dashboard';
}