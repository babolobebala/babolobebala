import { SquareAsterisk } from 'lucide-vue-next';
import { route } from 'ziggy-js';

export const utama = {};
export const tambahan = {
    urutan: 1,
    items: [
        {
            title: 'Manajemen Risiko',
            icon: SquareAsterisk,
            role: '',
            items: [
                {
                    title: 'Penetapan Konteks',
                    url: route('mare.konteks', {}, false),
                },
                {
                    title: 'Penetapan Risiko',
                    url: route('mare.main', {}, false),
                },
            ],
        },
    ],
};
export const admin = {};
