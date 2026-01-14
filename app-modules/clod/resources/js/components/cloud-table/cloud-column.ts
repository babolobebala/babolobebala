// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import type { ColumnDef } from '@tanstack/vue-table';

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import { h } from 'vue';
import { tableData } from './cloud-schema';
import DataTableRowActions from './cloud-view-action.vue';

// TODO BANGET AKU CAPEK DAN NGANTUK
export const columns: ColumnDef<tableData>[] = [
    // Nama
    {
        accessorKey: 'nama',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Nama Folder' }),
        cell: ({ row }) => h('div', { class: 'flex flex-col' }, [h('span', { class: '' }, row.getValue('nama'))]),

        enableSorting: true,
        enableHiding: false,
        enableResizing: true,

        size: 50,
        minSize: 50,
        maxSize: 50,
    },

    // jenis
    {
        accessorKey: 'jenis',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Jenis' }),
        cell: ({ row }) => h('div', { class: 'flex flex-col' }, [h('span', { class: '' }, row.getValue('jenis'))]),

        enableSorting: true,
        enableHiding: false,
        enableResizing: true,

        size: 50,
        minSize: 50,
        maxSize: 50,
    },

    // id_jenis
    {
        accessorKey: 'id_jenis',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'id_jenis' }),
        cell: ({ row }) => h('div', { class: 'flex flex-col' }, [h('span', { class: '' }, row.getValue('id_jenis'))]),

        enableSorting: true,
        enableHiding: false,
        enableResizing: true,

        size: 50,
        minSize: 50,
        maxSize: 50,
    },

    //   akses
    {
        accessorKey: 'akses',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'akses' }),
        cell: ({ row }) => h('div', { class: 'flex flex-col' }, [h('span', { class: '' }, row.getValue('akses'))]),

        enableSorting: true,
        enableHiding: false,
        enableResizing: true,

        size: 50,
        minSize: 50,
        maxSize: 50,
    },

    // Keterangan
    {
        accessorKey: 'keterangan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'User Entri' }),
        cell: ({ row }) =>
            h('div', { class: 'flex flex-col  w-max' }, [
                h('span', { class: 'text-xs text-muted-foreground' }, 'Dibuat Oleh : '),
                h('span', { class: 'text-xs ' }, row.original.created_by),
                h('span', { class: 'mt-2 text-xs text-muted-foreground ' }, 'Diupdate Oleh : '),
                h('span', { class: 'text-xs ' }, row.original.updated_by),
            ]),

        enableSorting: false,
        enableResizing: true,

        size: 30,
        minSize: 30,
        maxSize: 30,
    },

    // Action
    {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) => h(DataTableRowActions, { row }),

        enableHiding: false,
        enableResizing: true,

        size: 10,
        minSize: 10,
        maxSize: 10,
    },
];
