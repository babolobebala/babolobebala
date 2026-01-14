<script setup lang="ts" generic="T">
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Table } from '@tanstack/vue-table';
import { ChevronLeftIcon, ChevronRightIcon, ChevronsLeft, ChevronsRight } from 'lucide-vue-next';

interface DataTablePaginationProps {
    table: Table<T>;
}

const props = defineProps<DataTablePaginationProps>();
</script>

<template>
    <div class="bg-background flex items-center justify-between px-2 py-2">
        <!-- Bagian kiri -->
        <div class="flex items-center space-x-2 text-sm font-medium">Menampilkan {{ table.getFilteredRowModel().rows.length }} baris data</div>

        <!-- Bagian kanan -->
        <div class="flex items-center space-x-6 lg:space-x-8">
            <div class="flex items-center space-x-2">
                <p class="line-clamp-1 hidden text-sm font-medium md:block">Baris Per Halaman</p>
                <Select
                    :model-value="`${table.getState().pagination.pageSize}`"
                    @update:model-value="
                        (value) => {
                            const numValue = Number(value);
                            table.setPageSize(numValue);
                        }
                    "
                >
                    <SelectTrigger class="h-8 w-[70px] cursor-pointer">
                        <SelectValue :placeholder="`${table.getState().pagination.pageSize}`" />
                    </SelectTrigger>
                    <SelectContent side="top">
                        <SelectItem v-for="pageSize in [10, 25, 50]" :key="pageSize" :value="`${pageSize}`" class="cursor-pointer">
                            {{ pageSize }}
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div class="flex w-[100px] items-center justify-center text-sm font-medium">
                Hal {{ table.getState().pagination.pageIndex + 1 }} dari
                {{ table.getPageCount() }}
            </div>
            <div class="flex items-center space-x-2">
                <Button
                    variant="outline"
                    class="hidden h-8 w-8 cursor-pointer p-0 lg:flex"
                    :disabled="!table.getCanPreviousPage()"
                    @click="table.setPageIndex(0)"
                >
                    <span class="sr-only">Go to first page</span>
                    <ChevronsLeft class="h-4 w-4" />
                </Button>
                <Button variant="outline" class="h-8 w-8 cursor-pointer p-0" :disabled="!table.getCanPreviousPage()" @click="table.previousPage()">
                    <span class="sr-only">Go to previous page</span>
                    <ChevronLeftIcon class="h-4 w-4" />
                </Button>
                <Button variant="outline" class="h-8 w-8 cursor-pointer p-0" :disabled="!table.getCanNextPage()" @click="table.nextPage()">
                    <span class="sr-only">Go to next page</span>
                    <ChevronRightIcon class="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    class="hidden h-8 w-8 cursor-pointer p-0 lg:flex"
                    :disabled="!table.getCanNextPage()"
                    @click="table.setPageIndex(table.getPageCount() - 1)"
                >
                    <span class="sr-only">Go to last page</span>
                    <ChevronsRight class="h-4 w-4" />
                </Button>
            </div>
        </div>
    </div>
</template>
