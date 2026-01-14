// enableHiding : false = menampilkan column di HP
// enablePinning : false = totally menghilangkan column

import DataTableColumnHeader from '@/components/data-table/column-header.vue';
import DataTableRowActions from '@/components/data-table/data-table-action.vue';
import { ColumnOptionsMap, ColumnTitleMap } from '@/components/data-table/types';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { ColumnDef } from '@tanstack/vue-table';
import { h } from 'vue';
import { tableData } from './knms-schema';

export const allColumns: Record<string, ColumnDef<tableData>> = {
    id: {
        accessorKey: 'id',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'ID' }),
        cell: ({ row }) => h('div', {}, row.getValue('id') + '.'),

        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: 'w-4',
        },
    },

    nama: {
        accessorKey: 'nama',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Nama Kegiatan' }),
        cell: ({ row }) =>
            h('div', { class: 'flex flex-col' }, [
                h('span', { class: 'text-sm font-medium' }, row.getValue('nama')),
                h('span', { class: 'text-muted-foreground' }, '(' + row.original.deskripsi + ')'),
            ]),
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    kategori: {
        accessorKey: 'kategori',
        header: ({ column }) =>
            h(DataTableColumnHeader<tableData>, {
                column,
                title: 'Kategori',
            }),
        cell: ({ row }) => {
            const data = row.getValue('kategori');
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
        meta: {
            class: 'w-20',
        },
    },

    link: {
        accessorKey: 'link',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Link' }),
        cell: ({ row }) => {
            const links = row.getValue('link') as Array<{ nama: string; link: string }>;

            return h(
                'ul',
                {},
                links.flatMap((item, i) => {
                    const nodes = [
                        h(
                            'li',
                            { key: `link-${i}` },
                            h(
                                'a',
                                {
                                    href: item.link,
                                    target: '_blank',
                                    class: 'text-blue-600 hover:underline ',
                                },
                                item.nama,
                            ),
                        ),
                    ];

                    // Tambahkan separator jika bukan item terakhir
                    if (i < links.length - 1) {
                        nodes.push(
                            h(Separator, {
                                key: `sep-${i}`,
                                class: 'my-1',
                            }),
                        );
                    }
                    return nodes;
                }),
            );
        },
        enableSorting: true,
        enableHiding: false,
        enablePinning: false,
        meta: {
            class: '',
        },
    },

    tanggal_pelaksanaan: {
        accessorKey: 'tanggal_pelaksanaan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Tanggal' }),
        cell: ({ row }) => {
            const value = row.getValue('tanggal_pelaksanaan');
            if (!value) {
                return h('span', { class: 'text-foreground/40 italic ' }, 'Belum Terisi');
            }
            const date = new Date(row.getValue('tanggal_pelaksanaan'));
            const formattedDate = new Intl.DateTimeFormat('id-ID', {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric',
            }).format(date);
            return h('span', { class: '' }, formattedDate);
        },
        enableSorting: true,
        meta: {
            class: 'w-32',
        },
    },

    pic: {
        accessorKey: 'pic',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'PIC' }),
        cell: ({ row }) => h('div', { class: ' text-muted-foreground whitespace-pre-line max-w-40 ' }, row.getValue('pic')),
        enableSorting: true,
        meta: {
            class: 'w-32',
        },
    },

    keterangan: {
        accessorKey: 'keterangan',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'User Entri' }),
        cell: ({ row }) =>
            h('div', { class: 'flex flex-col  w-max' }, [
                h('span', { class: ' text-muted-foreground' }, 'Dibuat Oleh : '),
                h('span', { class: ' ' }, row.original.created_by),
                h('span', { class: 'mt-2  text-muted-foreground ' }, 'Diupdate Oleh : '),
                h('span', { class: ' ' }, row.original.updated_by),
            ]),
        enableSorting: true,
        meta: {
            class: 'w-32',
        },
    },

    actions: {
        id: 'actions',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Aksi' }),
        cell: ({ row }) =>
            h(
                h(DataTableRowActions, {
                    row: row.original,
                    crudForm: () => import('./knms-form.vue'),
                    deleteDialogProps: {
                        id: row.original.id,
                        title: `Hapus KMS: ${row.original.nama}`,
                        description: 'Data KMS ini akan dihapus permanen',
                        routeName: 'knms.main.delete',
                    },

                    modalTitle: `Edit KMS: ${row.original.nama}`,

                    renderRole: {
                        edit: ['Admin KMS'],
                        delete: ['Admin KMS'],
                        userAddition: true,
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

    deskripsi: {
        accessorKey: 'deskripsi',
        header: ({ column }) => h(DataTableColumnHeader<tableData>, { column, title: 'Deskripsi' }),
        cell: ({ row }) => h('span', { class: 'font-medium' }, row.getValue('deskripsi')),

        enablePinning: false,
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
