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

export const PACKAGE_LABEL: Record<string, string> = {
    visit_1x: 'Visit 1x',
    visit_10x: 'Visit 10x',
    all_day_month: 'All Day Month',
};

export const CATEGORY_LABEL: Record<string, string> = {
    pelajar: 'Pelajar',
    reguler: 'Reguler',
    dewasa: 'Dewasa',
    private_siang: 'Private Siang',
    private_malam: 'Private Malam',
};