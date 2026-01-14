import { Home, Lock } from 'lucide-vue-next';

export const utama = {
    urutan: 1,
    items: [
        {
            title: 'Beranda',
            url: '/home',
            icon: Home,
            role: '',
        },
    ],
};

export const tambahan = {};

// export const tambahan = {
//     urutan: 2,
//     items: [
//         {
//             title: 'Inovasi BPS KSB',
//             url: '/innovation-list',
//             icon: ListOrdered,
//             role: '',
//         },
//         {
//             title: 'Daftar Aplikasi BPS',
//             url: '/app-list',
//             icon: ListOrdered,
//             role: '',
//         },
//     ],
// };

export const admin = {
    urutan: 1,
    items: [
        {
            title: 'Manajemen Akun',
            icon: Lock,
            role: ['[superadmin]', 'Admin Auth'],
            items: [
                {
                    title: 'Manajemen Role',
                    url: '/role-manage',
                },
            ],
        },
    ],
};
