// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import DataTableRowActions from '@/components/data-table/data-table-action.vue';
import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { Checkbox } from '@/components/ui/checkbox';
import type { ColumnDef } from '@tanstack/vue-table';
import { h } from 'vue';
import { tableData } from '../mare-table/mako-schema';

export const allColumns: Record<string, ColumnDef<tableData>> = {
    select: {
        accessorKey: 'select',
        header: ({ table }) =>
            h(Checkbox, {
                modelValue: table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate'),
                'onUpdate:modelValue': (value) => table.toggleAllPageRowsSelected(!!value),
                ariaLabel: 'Select all',
                class: 'bg-background border-foreground/40',
            }),
        cell: ({ row }) =>
            h(Checkbox, {
                modelValue: row.getIsSelected(),
                'onUpdate:modelValue': (value) => row.toggleSelected(!!value),
                ariaLabel: 'Select row',
                class: 'bg-background border-foreground/40',
            }),
        enableSorting: false,
        enableHiding: false,
        meta: {
            class: 'w-2',
        },
    },

    ikss: {
        accessorKey: 'ikss',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'IKSS' }),
        cell: ({ row }) => h('div', {}, row.getValue('ikss')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-32',
        },
    },

    sasaran_strategis: {
        accessorKey: 'sasaran_strategis',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Sasaran Strategis' }),
        cell: ({ row }) => h('div', {}, row.getValue('sasaran_strategis')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    indikator_kinerja: {
        accessorKey: 'indikator_kinerja',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Indikator Kinerja' }),
        cell: ({ row }) => h('div', {}, row.getValue('indikator_kinerja')),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    actions: {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./konteks-form1.vue'),
                    deleteDialogProps: {
                        id: row.original.id,
                        title: `Hapus Konteks Risiko`,
                        description: 'Data Konteks Risiko ini akan dihapus permanen',
                        routeName: 'mare.konteks.delete',
                    },
                    modalTitle: `Edit Konteks Risiko`,
                    renderRole: {
                        edit: ['Admin Manajemen Risiko'],
                        delete: ['Admin Manajemen Risiko'],
                        userAddition: false,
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
