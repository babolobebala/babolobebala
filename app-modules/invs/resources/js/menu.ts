import { TicketSlash } from 'lucide-vue-next';

export const utama = {};

export const tambahan = {
    urutan: 1,
    items: [
        {
            title: 'Pengajuan Inovasi',
            url: route('invs.main', {}, false),
            icon: TicketSlash,
            role: '',
        },
    ],
};

export const admin = {};
