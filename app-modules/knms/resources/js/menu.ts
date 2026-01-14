import { Archive } from 'lucide-vue-next';
import { route } from 'ziggy-js';

export const utama = {};

export const tambahan = {
    urutan: 1,
    items: [
        {
            title: 'Arsip Pengetahuan',
            url: route('knms.main', {}, false),
            icon: Archive,
            role: '',
        },
    ],
};
export const admin = {};
