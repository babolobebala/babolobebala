// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import DataTableRowActions from '@/components/data-table/data-table-action.vue';
import CrudDialog from '@/components/data-table/data-table-crud-dialog.vue';
import DataTableRowInlineActions from '@/components/data-table/data-table-inline-action.vue';
import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { media } from '@/lib/page';
import type { ColumnDef } from '@tanstack/vue-table';
import { FileText, Upload } from 'lucide-vue-next';
import { h } from 'vue';
import CrudForm from './invs-form-fileform.vue';
import { tableData } from './invs-schema';

export const allColumns: Record<string, ColumnDef<tableData>> = {
    nama_inovasi: {
        accessorKey: 'nama_inovasi',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Nama Inovasi' }),
        cell: ({ row }) => h('div', {}, row.getValue('nama_inovasi')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-40',
        },
    },

    deskripsi_inovasi: {
        accessorKey: 'deskripsi_inovasi',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Deskripsi' }),
        cell: ({ row }) => h('div', {}, row.getValue('deskripsi_inovasi')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    nama_inovator: {
        accessorKey: 'nama_inovator',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Nama Inovator' }),
        cell: ({ row }) => h('div', {}, row.getValue('nama_inovator')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    status_inovasi: {
        accessorKey: 'status_inovasi',
        header: ({ column }) =>
            h(DataTableColumnHeader<tableData>, {
                column,
                title: 'Status Inovasi',
            }),
        cell: ({ row }) => {
            return h(DataTableRowInlineActions, {
                id: row.original.id,
                field: 'status_inovasi',
                item: row.original.status_inovasi,
                options: [
                    { label: 'Baru', value: 'Baru', color: 'primary' },
                    { label: 'Lama', value: 'Lama', color: 'secondary' },
                ],
                routeName: '',
                renderRole: ['NULL'],
            });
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
            class: 'w-20',
        },
    },

    tanggal_pengajuan: {
        accessorKey: 'tanggal_pengajuan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Tanggal Pengajuan' }),
        cell: ({ row }) => {
            const value = row.getValue('tanggal_pengajuan');
            if (!value) {
                return h('span', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI');
            }
            const date = new Date(row.getValue('tanggal_pengajuan'));
            const formattedDate = new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
            }).format(date);
            return h('span', { class: '' }, formattedDate);
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    tanggal_estimasi_dimulai: {
        accessorKey: 'tanggal_estimasi_dimulai',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Tanggal Estimasi Dimulai' }),
        cell: ({ row }) => {
            const value = row.getValue('tanggal_estimasi_dimulai');
            if (!value) {
                return h('span', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI');
            }
            const date = new Date(row.getValue('tanggal_estimasi_dimulai'));
            const formattedDate = new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
            }).format(date);
            return h('span', { class: '' }, formattedDate);
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    tanggal_estimasi_selesai: {
        accessorKey: 'tanggal_estimasi_selesai',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Tanggal Estimasi Selesai' }),
        cell: ({ row }) => {
            const value = row.getValue('tanggal_estimasi_selesai');
            if (!value) {
                return h('span', { class: 'text-foreground/40 italic ' }, 'BELUM TERISI');
            }
            const date = new Date(row.getValue('tanggal_estimasi_selesai'));
            const formattedDate = new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
            }).format(date);
            return h('span', { class: '' }, formattedDate);
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    upload_file: {
        accessorKey: 'upload_file',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Upload File' }),
        cell: ({ row }) => {
            return h('div', { class: 'flex flex-col gap-1' }, [
                h(CrudDialog, {
                    triggerLabel: ' ',
                    triggerIcon: Upload,
                    formComponent: CrudForm,
                    row: row.original,
                    defaultRow: { id: row.original.id, file_form: null, file_deskripsi: null },
                    class: 'px-1 py-1 my-0.5 rounded mr-1 mb-1 w-10 m-auto',

                    renderRole: {
                        edit: ['Admin Inovasi'],
                        userAddition: true,
                        statusField: 'status_tindaklanjut',
                        disableEditIf: ['Sudah'],
                    },
                }),
            ]);
        },

        enableSorting: false,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-0',
        },
    },

    file_form: {
        accessorKey: 'file_form',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'File Pengajuan' }),
        cell: ({ row }) => {
            const fileVal = row.getValue('file_form') as string | null;
            const filePath = fileVal ? media + fileVal : null;

            if (filePath) {
                return h(
                    'a',
                    {
                        href: filePath,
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
            class: 'w-10',
        },
    },

    file_deskripsi: {
        accessorKey: 'file_deskripsi',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'File Deskripsi' }),
        cell: ({ row }) => {
            const fileVal = row.getValue('file_deskripsi') as string | null;
            const filePath = fileVal ? media + fileVal : null;

            if (filePath) {
                return h(
                    'a',
                    {
                        href: filePath,
                        target: '_blank',
                        class: 'inline-flex items-center gap-1 text-primary hover:underline',
                    },
                    [h(FileText, { class: 'w-4 h-4' }), h('span', null, 'Lihat File')],
                );
            }

            return h('span', { class: 'text-gray-400 italic ' }, 'BELUM ADA FILE');
        },

        enableSorting: false,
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
                routeName: 'invs.main.update',
                renderRole: ['Admin Inovasi'],
            });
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
        meta: { class: 'w-20' },
    },

    status_tindaklanjut: {
        accessorKey: 'status_tindaklanjut',
        header: ({ column }) =>
            h(DataTableColumnHeader<tableData>, {
                column,
                title: 'Status Tindak Lanjut',
            }),
        cell: ({ row }) => {
            return h(DataTableRowInlineActions, {
                id: row.original.id,
                field: 'status_tindaklanjut',
                item: row.original.status_tindaklanjut,
                options: [
                    { label: 'Belum', value: 'Belum', color: 'secondary' },
                    { label: 'Sudah', value: 'Sudah', color: 'success' },
                ],
                routeName: 'invs.main.update',
                renderRole: ['Admin Inovasi'],
            });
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
        meta: { class: 'w-20' },
    },

    actions: {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./invs-form.vue'),
                    deleteDialogProps: {
                        id: row.original.id,
                        title: `Hapus Inovasi: ${row.original.nama_inovasi}`,
                        description: 'Data inovasi ini akan dihapus permanen',
                        routeName: 'invs.main.delete',
                    },
                    modalTitle: `Edit Inovasi: ${row.original.nama_inovasi}`,
                    renderRole: {
                        edit: ['Admin Inovasi'],
                        delete: ['Admin Inovasi'],
                        userAddition: true,
                        statusField: 'status_tindaklanjut',
                        disableDeleteIf: ['Sudah'],
                        disableEditIf: ['Sudah'],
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

    actions_tanggal: {
        id: 'actions_tanggal',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./invs-form-tanggal.vue'),
                    renderRole: {
                        edit: ['Admin Inovasi'],
                        delete: ['NULL'],
                        userAddition: false,
                        statusField: 'status_tindaklanjut',
                        disableDeleteIf: ['Sudah'],
                        disableEditIf: ['Sudah'],
                    },
                }),
            ),
        enableHiding: false,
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
