export const DAY_ORDER = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'] as const;

export const DAY_LABEL: Record<string, string> = {
    senin: 'Monday',
    selasa: 'Tuesday',
    rabu: 'Wednesday',
    kamis: 'Thursday',
    jumat: 'Friday',
    sabtu: 'Saturday',
    minggu: 'Sunday',
};

export const LEVEL_LABEL: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
};

export const rupiah = (value: number) => `Rp ${value.toLocaleString('id-ID')}`;