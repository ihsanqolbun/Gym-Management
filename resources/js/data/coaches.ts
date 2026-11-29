export type StaticCoach = {
    id: number;
    name: string;
    specialty: string;
    photo: string | null;
};

export const coaches: StaticCoach[] = [
    { id: 1, name: 'Coach A', specialty: 'Muay Thai', photo: null },
    { id: 2, name: 'Coach B', specialty: 'Boxing & Conditioning', photo: null },
    { id: 3, name: 'Coach C', specialty: 'Clinch & Sparring', photo: null },
];