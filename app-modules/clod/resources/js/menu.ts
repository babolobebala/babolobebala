import { Folder, FolderDot } from 'lucide-vue-next';

export const utama = {
    urutan: 2,
    items: [
        {
            title: 'OneDrive',
            url: route('cloud.drive', {}, false),
            icon: Folder,
            role: '',
        },
    ],
};

export const tambahan = {};

export const admin = {
    urutan: 2,
    items: [
        {
            title: 'Manajemen OneDrive',
            url: '/drive-manage',
            icon: FolderDot,
            role: ['[superadmin]', 'Admin Auth'],
        },
    ],
};
