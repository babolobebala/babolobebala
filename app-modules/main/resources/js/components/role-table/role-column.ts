// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import type { ColumnDef } from '@tanstack/vue-table';

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import Badge from '@/components/ui/badge/Badge.vue';
import { h } from 'vue';
import { tableData } from './role-schema';
import DataTableRowActions from './role-view-action.vue';

export const columns: ColumnDef<tableData>[] = [
    // Role
    {
        accessorKey: 'role',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Nama Role' }),
        cell: ({ row }) =>
            h('div', { class: 'flex flex-col min-w-40' }, [
                h('span', { class: 'font-medium' }, row.getValue('role')),
                h('span', { class: 'text-sm text-muted-foreground whitespace-pre-line' }, '(' + row.original.description + ')'),
            ]),

        enableSorting: true,
        enableHiding: false,
        enableResizing: true,

        size: 600,
        minSize: 600,
        maxSize: 1000,
    },

    // Permission
    {
        accessorKey: 'permissions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Daftar Permissions' }),
        cell: ({ row }) => {
            const data = row.getValue('permissions');
            return Array.isArray(data)
                ? h(
                      'div',
                      { class: 'flex flex-wrap max-w-60' },
                      data.sort().map((item) => h(Badge, { class: 'px-1 py-1 my-0.5 rounded mr-1 mb-1' }, () => item)),
                  )
                : '';
        },

        enableSorting: true,
        enableColumnFilter: true,
        enableResizing: true,

        size: 150,
        minSize: 50,
        maxSize: 200,

        filterFn: (row, columnId, filterValue) => {
            const rowValue = row.getValue(columnId); // array di sini
            if (!Array.isArray(rowValue)) return false;

            // cek apakah ada item dalam array rowValue yang match dengan salah satu filterValue
            return filterValue.some((val: any) => rowValue.includes(val));
        },
    },

    // User
    {
        accessorKey: 'users',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Daftar Users' }),
        cell: ({ row }) => {
            const data = row.getValue('users');
            return Array.isArray(data)
                ? h(
                      'div',
                      { class: 'flex flex-col gap-1' },
                      data
                          .sort()
                          .map((item) =>
                              h(Badge, { class: 'px-1 py-1 my-0.5 rounded max-w-40 text-xs' }, () => h('span', { class: 'truncate' }, item)),
                          ),
                  )
                : '';
        },

        enableSorting: true,
        enableColumnFilter: true,
        enableResizing: true,

        size: 200,
        minSize: 150,
        maxSize: 400,

        filterFn: (row, columnId, filterValue) => {
            const rowValue = row.getValue(columnId); // array di sini
            if (!Array.isArray(rowValue)) return false;

            // cek apakah ada item dalam array rowValue yang match dengan salah satu filterValue
            return filterValue.some((val: any) => rowValue.includes(val));
        },
    },

    // Action
    {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) => h(DataTableRowActions, { row }),

        enableHiding: false,
        enableResizing: true,

        size: 50,
        minSize: 50,
        maxSize: 50,
    },
];
