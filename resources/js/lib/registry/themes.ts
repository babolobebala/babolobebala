export const themes = [
    {
        name: 'BPSKSB',
        label: 'BPSKSB',
    },
    {
        name: 'comingsoon',
        label: 'comingsoon',
    },
] as const;

export type Theme = (typeof themes)[number];
