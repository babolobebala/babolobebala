<script setup lang="ts">
import DataTablePagination from '@/components/data-table/table-pagination.vue';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { valueUpdater } from '@/lib/utils';
import type { ColumnDef, ColumnFiltersState, SortingState, VisibilityState } from '@tanstack/vue-table';
import {
    FlexRender,
    getCoreRowModel,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useVueTable,
} from '@tanstack/vue-table';
import { ref, type Component } from 'vue';
import DataTableToolbar from './data-table-toolbar.vue';
declare module '@tanstack/vue-table' {
    interface ColumnMeta<TData, TValue> {
        class?: string;
    }
}

// DATA : semua DATA tanpa terkecuali
// COLUMN : current DATA BISA DILIHAT DI CONTOH
// SEARCH FIELD KALAU TRUE : ADAIN SEARCH BUTTON, FALSE TIDAK
// DOWNLOAD FIELD KALAU TRUE : ADAIN DOWNLOAD BUTTON, FALSE TIDAK

const emit = defineEmits(['changeTab']);

const props = defineProps<{
    data: any[];
    columns: ColumnDef<any, any>[];

    // Ini tombol tombol di table. default untuk ini semua adalah false
    searchField: boolean;
    addField: boolean;
    downloadField: boolean;
    importField: boolean;

    // Untuk create new
    formComponent: Component;
    defaultRow: Record<string, any>;

    // Untuk import, isi kalau importField = true
    importComponent?: Component;
    // Untuk tab. optional kalau pake tab
    tabs?: { label: string; value: string }[];

    // Add dialog props. optional
    addDialogProps?: {
        modalTitle?: string;
        modalSub?: string;
    };
}>();

const sorting = ref<SortingState>([]);
const columnFilters = ref<ColumnFiltersState>([]);
const columnVisibility = ref<VisibilityState>({});
const rowSelection = ref({});

const table = useVueTable({
    get data() {
        return props.data;
    },
    get columns() {
        return props.columns;
    },
    state: {
        get sorting() {
            return sorting.value;
        },
        get columnFilters() {
            return columnFilters.value;
        },
        get columnVisibility() {
            return columnVisibility.value;
        },
        get rowSelection() {
            return rowSelection.value;
        },
    },
    enableRowSelection: true,
    onSortingChange: (updaterOrValue) => valueUpdater(updaterOrValue, sorting),
    onColumnFiltersChange: (updaterOrValue) => valueUpdater(updaterOrValue, columnFilters),
    onColumnVisibilityChange: (updaterOrValue) => valueUpdater(updaterOrValue, columnVisibility),
    onRowSelectionChange: (updaterOrValue) => valueUpdater(updaterOrValue, rowSelection),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
});
</script>

<template>
    <div class="">
        <DataTableToolbar
            class="w-full overflow-x-auto"
            :table="table"
            :search-field="searchField"
            :add-field="addField"
            :download-field="downloadField"
            :import-field="importField"
            :form-component="formComponent"
            :import-component="importComponent"
            :default-row="defaultRow"
            :tabs="tabs"
            :add-dialog-props="addDialogProps"
            @changeTab="$emit('changeTab', $event)"
        />
        <div class="rounded-md border">
            <Table class="table-auto">
                <TableHeader>
                    <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
                        <TableHead v-for="header in headerGroup.headers" :key="header.id" :class="header.column.columnDef.meta?.class">
                            <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header" :props="header.getContext()" />
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody class="text-xs">
                    <template v-if="table.getRowModel().rows?.length">
                        <TableRow
                            v-for="(row, index) in table.getRowModel().rows"
                            :key="row.id"
                            :data-state="row.getIsSelected() && 'selected'"
                            :class="index % 2 === 0 ? 'bg-primary/10' : ''"
                        >
                            <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id" :class="cell.column.columnDef.meta?.class">
                                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                            </TableCell>
                        </TableRow>
                    </template>
                    <TableRow v-else>
                        <TableCell :colspan="columns.length" class="h-24 text-center"> Tidak Ada Hasil yang Bisa Ditampilkan </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>

        <DataTablePagination :table="table" />
    </div>
</template>
