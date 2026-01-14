import { media } from '@/lib/page';
import { h } from 'vue';
import type { IApp } from '../type';

const apps: IApp[] = [
    {
        name: 'MARIMAS',
        logo: h('img', { src: media + 'img/inovasi/MARIMAS.png', alt: 'BPS KSB', class: 'w-16 h-16' }),
        desc: 'Website Untuk Mengelola Dokumentasi BPS Kabupaten Sumbawa Barat',
    },
    {
        name: 'CAKAP',
        logo: h('img', { src: media + 'img/inovasi/CAKAP.png', alt: 'BPS KSB', class: 'w-14 h-14' }),
        desc: 'Website Untuk Pencatatan Buku Tamu dan PST BPS Kabupaten Sumbawa Barat',
    },
    {
        name: 'SIBALONG',
        logo: h('img', { src: media + 'img/inovasi/SIBALONG.png', alt: 'BPS KSB', class: 'w-14 h-14' }),
        desc: 'Website Untuk Mempermudah Anda Mengakses Layanan PST dan Mempercepat Pencarian Data Yang Dikelola oleh Badan Pusat Statistik Kabupaten Sumbawa Barat',
    },

    {
        name: 'PANTAU DESA',
        logo: h('img', { src: media + 'img/inovasi/MARIMAS.png', alt: 'BPS KSB', class: 'w-14 h-14' }),
        desc: 'Aplikasi untuk pertemuan daring (online) BPS',
    },
    {
        name: 'Community BPS',
        logo: h('img', { src: media + 'img/inovasi/MARIMAS.png', alt: 'BPS KSB', class: 'w-14 h-14' }),
        desc: 'Aplikasi untuk melihat ini itu',
    },
];

export default apps;
