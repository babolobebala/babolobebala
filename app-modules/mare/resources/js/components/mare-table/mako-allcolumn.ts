// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import DataTableRowActions from '@/components/data-table/data-table-action.vue';
import DataTableRowInlineActions from '@/components/data-table/data-table-inline-action.vue';
import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { Badge } from '@/components/ui/badge';
import type { ColumnDef } from '@tanstack/vue-table';
import { FileText } from 'lucide-vue-next';
import { h } from 'vue';
import { tableData } from './mako-schema';

const terjadiLabels: Record<number, string> = {
    5: 'Hampir Pasti Terjadi',
    4: 'Sering Terjadi',
    3: 'Kadang Terjadi',
    2: 'Jarang Terjadi',
    1: 'Hampir Tidak Terjadi',
};

const dampakLabels: Record<number, string> = {
    5: 'Sangat Signifikan',
    4: 'Signifikan',
    3: 'Moderat',
    2: 'Minor',
    1: 'Tidak Signifikan',
};

const levelColors: Record<number, string> = {
    5: 'bg-destructive text-destructive-foreground text-[10px]',
    4: 'bg-secondary text-secondary-foreground text-[10px]',
    3: 'bg-yellow-500 text-white text-[10px]',
    2: 'bg-success text-success-foreground text-[10px]',
    1: 'bg-primary text-primary-foreground text-[10px]',
};

const levelRisiko = [
    { min: 20, max: 25, label: 'Sangat Tinggi', color: 'bg-destructive text-destructive-foreground text-[10px]' },
    { min: 15, max: 19, label: 'Tinggi', color: 'bg-secondary text-secondary-foreground text-[10px]' },
    { min: 11, max: 14, label: 'Sedang', color: 'bg-yellow-500 text-white text-[10px]' },
    { min: 6, max: 10, label: 'Rendah', color: 'bg-success text-success-foreground text-[10px]' },
    { min: 1, max: 5, label: 'Sangat Rendah', color: 'bg-primary text-primary-foreground text-[10px]' },
];

export const allColumns: Record<string, ColumnDef<tableData>> = {
    identifikasi_no: {
        accessorKey: 'identifikasi_no',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'No.' }),
        cell: ({ row }) => h('div', {}, row.getValue('identifikasi_no') + '.'),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-2',
        },
    },

    konteks_ikss: {
        accessorKey: 'konteks_ikss',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'IKSS' }),
        cell: ({ row }) => h('div', {}, row.getValue('konteks_ikss')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-4',
        },
    },

    konteks_sasaran_strategis: {
        accessorKey: 'konteks_sasaran_strategis',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Sasaran Strategis' }),
        cell: ({ row }) => h('div', {}, row.getValue('konteks_sasaran_strategis')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-4',
        },
    },

    konteks_indikator_kinerja: {
        accessorKey: 'konteks_indikator_kinerja',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Indikator Kinerja' }),
        cell: ({ row }) => h('div', {}, row.getValue('konteks_indikator_kinerja')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-4',
        },
    },

    kegiatan: {
        accessorKey: 'kegiatan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Kegiatan' }),
        cell: ({ row }) => h('div', {}, row.getValue('kegiatan')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-4',
        },
    },

    identifikasi_tahapan: {
        accessorKey: 'identifikasi_tahapan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Tahapan' }),
        cell: ({ row }) => {
            const no = row.original.identifikasi_no ?? ''; // fallback ke string kosong
            const tahap = row.getValue('identifikasi_tahapan') ?? '';
            return h('div', {}, `${no}.${tahap}`); // gabungkan dengan tanda hubung
        },
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-8',
        },
    },

    identifikasi_uraian: {
        accessorKey: 'identifikasi_uraian',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Uraian' }),
        cell: ({ row }) => h('div', {}, row.getValue('identifikasi_uraian')),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    identifikasi_pic: {
        accessorKey: 'identifikasi_pic',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Penanggung Jawab' }),
        cell: ({ row }) => {
            const data = row.getValue('identifikasi_pic');
            return Array.isArray(data)
                ? h(
                      'div',
                      { class: 'flex flex-wrap max-w-60' },
                      data.sort().map((item) => h(Badge, { class: 'px-1 py-1 my-0.5 rounded mr-1 mb-1' }, () => item)),
                  )
                : '';
        },
        filterFn: (row, id, filterValues: string[]) => {
            const rowValue: any = row.getValue(id);
            if (rowValue === undefined || rowValue === null) return false;
            if (Array.isArray(rowValue)) {
                return filterValues.some((fv) => rowValue.includes(fv));
            }
            return filterValues.includes(rowValue);
        },
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-52',
        },
    },

    risiko_pernyataan: {
        accessorKey: 'risiko_pernyataan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Pernyataan Risiko' }),
        cell: ({ row }) =>
            h(
                'div',
                {},
                row.getValue('risiko_pernyataan')
                    ? row.getValue('risiko_pernyataan')
                    : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI'),
            ),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    risiko_penyebab: {
        accessorKey: 'risiko_penyebab',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Penyebab Risiko' }),
        cell: ({ row }) =>
            h(
                'div',
                {},
                row.getValue('risiko_pernyataan') ? row.getValue('risiko_penyebab') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI'),
            ),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    risiko_dampak: {
        accessorKey: 'risiko_dampak',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Dampak Risiko' }),
        cell: ({ row }) =>
            h(
                'div',
                {},
                row.getValue('risiko_pernyataan') ? row.getValue('risiko_dampak') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI'),
            ),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    risiko_levelkemungkinan: {
        accessorKey: 'risiko_levelkemungkinan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Terjadi' }),
        cell: ({ row }) => {
            const value = row.getValue('risiko_levelkemungkinan');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }
            const num = Number(value);
            return h(
                Badge,
                {
                    class: levelColors[num],
                },
                () => `${num} - ${terjadiLabels[num]}`,
            );
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },
    risiko_leveldampak: {
        accessorKey: 'risiko_leveldampak',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Dampak' }),
        cell: ({ row }) => {
            const value = row.getValue('risiko_leveldampak');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }

            const num = Number(value);
            return h(
                Badge,
                {
                    class: levelColors[num],
                },
                () => `${num} - ${dampakLabels[num]}`,
            );
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    risiko_gabungan: {
        accessorKey: 'risiko_gabungan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Matriks' }),
        cell: ({ row }) => {
            const { risiko_levelkemungkinan, risiko_leveldampak } = row.original;
            if (!risiko_levelkemungkinan || !risiko_leveldampak) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }
            const num1 = Number(risiko_levelkemungkinan);
            const num2 = Number(risiko_leveldampak);
            return h('div', { class: 'flex-col flex gap-1 items-start' }, [
                h('span', { class: 'font-bold' }, 'Kemungkinan:'),
                h(Badge, { class: levelColors[num1] }, () => `${num1} - ${terjadiLabels[num1]} `),
                h('span', { class: 'font-bold' }, 'Dampak:'),

                h(Badge, { class: levelColors[num2] }, () => `${num2} - ${dampakLabels[num2]}`),
            ]);
        },

        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    risiko_levelkategori: {
        accessorKey: 'risiko_levelkategori',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Risiko' }),
        cell: ({ row }) => {
            const value = row.getValue('risiko_levelkategori');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }

            const num = Number(value);
            const level = levelRisiko.find((r) => num >= r.min && num <= r.max);

            if (!level) {
                return h(Badge, { class: 'bg-gray-300 text-black' }, () => `${num} - Tidak Diketahui`);
            }

            return h(Badge, { class: level.color }, () => `${num} - ${level.label}`);
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    status_pengajuan: {
        accessorKey: 'status_pengajuan',
        header: ({ column }) =>
            h(DataTableColumnHeader<tableData>, {
                column,
                title: 'Status Pengajuan',
            }),
        cell: ({ row }) => {
            return h(DataTableRowInlineActions, {
                id: row.original.id,
                field: 'status_pengajuan',
                item: row.original.status_pengajuan,
                options: [
                    { label: 'Diajukan', value: 'Diajukan', color: 'primary' },
                    { label: 'Ditolak', value: 'Ditolak', color: 'destructive' },
                    { label: 'Disetujui', value: 'Disetujui', color: 'success' },
                ],
                routeName: 'mare.main.update',
                renderRole: ['Admin Manajemen Risiko'],
            });
        },
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-20',
        },
    },

    rtp_uraian: {
        accessorKey: 'rtp_uraian',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Rencana Tindak Penanganan Risiko (RTP)' }),
        cell: ({ row }) =>
            h('div', {}, row.getValue('rtp_uraian') ? row.getValue('rtp_uraian') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI')),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'max-w-40',
        },
    },

    rtp_output: {
        accessorKey: 'rtp_output',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Target Output' }),
        cell: ({ row }) =>
            h('div', {}, row.getValue('rtp_uraian') ? row.getValue('rtp_output') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI')),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-12',
        },
    },

    rtp_waktu_mulai: {
        accessorKey: 'rtp_waktu_mulai',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Waktu Mulai' }),
        cell: ({ row }) =>
            h(
                'div',
                {},
                row.getValue('rtp_uraian') ? row.getValue('rtp_waktu_mulai') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI'),
            ),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-12',
        },
    },

    rtp_waktu_selesai: {
        accessorKey: 'rtp_waktu_selesai',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Waktu Selesai' }),
        cell: ({ row }) =>
            h(
                'div',
                {},
                row.getValue('rtp_uraian') ? row.getValue('rtp_waktu_selesai') : h('i', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI'),
            ),
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-12',
        },
    },

    rtp_levelkemungkinan: {
        accessorKey: 'rtp_levelkemungkinan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Terjadi (Residual)' }),
        cell: ({ row }) => {
            const value = row.getValue('rtp_levelkemungkinan');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }
            const num = Number(value);
            return h(
                Badge,
                {
                    class: levelColors[num],
                },
                () => `${num} - ${terjadiLabels[num]}`,
            );
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    rtp_leveldampak: {
        accessorKey: 'rtp_leveldampak',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Dampak (Residual)' }),
        cell: ({ row }) => {
            const value = row.getValue('rtp_leveldampak');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }

            const num = Number(value);
            return h(
                Badge,
                {
                    class: levelColors[num],
                },
                () => `${num} - ${dampakLabels[num]}`,
            );
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    rtp_gabungan: {
        accessorKey: 'rtp_gabungan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Matriks (Residual)' }),
        cell: ({ row }) => {
            const { rtp_levelkemungkinan, rtp_leveldampak } = row.original;
            if (!rtp_levelkemungkinan || !rtp_leveldampak) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }
            const num1 = Number(rtp_levelkemungkinan);
            const num2 = Number(rtp_leveldampak);
            return h('div', { class: 'flex-col flex gap-1 items-start' }, [
                h('span', { class: 'font-bold' }, 'Kemungkinan:'),
                h(Badge, { class: levelColors[num1] }, () => `${num1} - ${terjadiLabels[num1]} `),
                h('span', { class: 'font-bold' }, 'Dampak:'),

                h(Badge, { class: levelColors[num2] }, () => `${num2} - ${dampakLabels[num2]}`),
            ]);
        },

        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    rtp_levelkategori: {
        accessorKey: 'rtp_levelkategori',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Level Risiko (Residual)' }),
        cell: ({ row }) => {
            const value = row.getValue('rtp_levelkategori');
            if (!value) {
                return h('i', { class: 'text-foreground/40 italic' }, 'BELUM TERISI');
            }

            const num = Number(value);
            const level = levelRisiko.find((r) => num >= r.min && num <= r.max);

            if (!level) {
                return h(Badge, { class: 'bg-gray-300 text-black' }, () => `${num} - Tidak Diketahui`);
            }

            return h(Badge, { class: level.color }, () => `${num} - ${level.label}`);
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-24',
        },
    },

    status_tindaklanjut: {
        accessorKey: 'status_tindaklanjut',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Status Penanganan' }),
        cell: ({ row }) => {
            return h(DataTableRowInlineActions, {
                id: row.original.id,
                field: 'status_tindaklanjut',
                item: row.original.status_tindaklanjut,
                options: [
                    { label: 'Belum', value: 'Belum', color: 'secondary' },
                    { label: 'Sudah', value: 'Sudah', color: 'success' },
                ],
                routeName: 'mare.main.update',
                renderRole: ['Admin Manajemen Risiko'],
            });
        },
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-20',
        },
    },

    rtp_file_path: {
        accessorKey: 'rtp_file_path',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Realisasi' }),
        cell: ({ row }) => {
            const fileVal = row.getValue('rtp_file_path') as string | null;

            if (fileVal) {
                return h(
                    'a',
                    {
                        href: fileVal,
                        target: '_blank',
                        class: 'inline-flex items-center gap-1 text-primary hover:underline',
                    },
                    [h(FileText, { class: 'w-4 h-4' }), h('span', null, 'Lihat File')],
                );
            }
            return h('span', { class: 'text-foreground/40 italic ' }, 'BELUM ADA FILE');
        },
        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-8',
        },
    },

    actions: {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./mako-form1.vue'),
                    deleteDialogProps: {
                        id: row.original.id,
                        title: `Hapus Risiko : ${row.original.identifikasi_tahapan}`,
                        description: 'Data Risiko ini akan dihapus permanen',
                        routeName: 'mare.main.delete',
                    },
                    modalTitle: `Edit Risiko: ${row.original.identifikasi_tahapan}`,
                    renderRole: {
                        edit: ['Admin Manajemen Risiko'],
                        delete: ['Admin Manajemen Risiko'],
                        userAddition: true,
                    },
                }),
            ),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-12',
        },
    },

    actions_2: {
        id: 'actions_2',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./mako-form2.vue'),

                    modalTitle: `Edit Analisis Risiko: ${row.original.identifikasi_tahapan}`,
                    renderRole: {
                        edit: ['Admin Manajemen Risiko'],
                        delete: ['Admin Manajemen Risiko'],
                        userAddition: true,
                        statusField: 'status_pengajuan',
                        disableDeleteIf: ['Disetujui'],
                        disableEditIf: ['Disetujui'],
                    },
                }),
            ),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-0 whitespace-nowrap',
        },
    },

    actions_3: {
        id: 'actions_3',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./mako-form3.vue'),

                    modalTitle: `Edit Analisis Risiko: ${row.original.identifikasi_tahapan}`,
                    renderRole: {
                        edit: ['Admin Manajemen Risiko'],
                        delete: ['Admin Manajemen Risiko'],
                        userAddition: true,
                        statusField: 'status_pengajuan',
                        disableDeleteIf: ['Diajukan', 'Ditolak'],
                        disableEditIf: ['Diajukan', 'Ditolak'],
                    },
                }),
            ),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-0 whitespace-nowrap',
        },
    },
};

export function getColumns(
    keys: (keyof typeof allColumns)[],
    optionsMap: ColumnOptionsMap = {},
    titleMap: ColumnTitleMap = {},
    contextMap: Record<string, any[]> = {},
): ColumnDef<tableData>[] {
    return keys.map((key) => {
        const col = allColumns[key];
        const customTitle = titleMap[key] ?? key;
        if (optionsMap[key]) {
            const s1 = optionsMap[key].sort((a, b) => a.localeCompare(b));
            return {
                ...col,
                header: ({ column }: any) =>
                    h(DataTableColumnHeader<tableData>, {
                        column,
                        title: customTitle,
                        options: s1.map((item) => ({ label: item, value: item, color: 'primary' })),
                    }),
            } as ColumnDef<tableData>;
        }

        if (contextMap[key]) {
            return {
                ...col,
                cell: ({ row }: any) => {
                    const val = row.original[key];
                    const label = contextMap[key].find((c: any) => c.id === val)?.name ?? '-';
                    return h('div', {}, label);
                },
            } as ColumnDef<tableData>;
        }
        return col;
    });
}
