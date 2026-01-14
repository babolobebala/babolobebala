<script setup lang="ts">
import CrudDialog from '@/components/data-table/data-table-crud-dialog.vue';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { usePage } from '@inertiajs/vue3';
import type { Table } from '@tanstack/vue-table';
import { useDebounceFn } from '@vueuse/core';
import ExcelJS from 'exceljs';
import { Download, Import, Search, X } from 'lucide-vue-next';
import { computed, ref, watch, type Component } from 'vue';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

const emit = defineEmits(['changeTab']); // biar bisa trigger ke parent

// Props
const props = defineProps<{
    table: Table<any>;
    searchField: boolean;
    addField: boolean;
    downloadField: boolean;
    importField: boolean;

    formComponent: Component;
    importComponent?: Component;
    defaultRow: Record<string, any>;

    tabs?: { label: string; value: string }[];

    addDialogProps?: {
        modalTitle?: string;
        modalSub?: string;
    };
}>();

// Inertia Props
const page = usePage<any>();
const isImportFailureOpen = ref(false);
const importFailures = ref<any[]>([]);
watch(
    () => page.props.importFailures,
    (val) => {
        if (val && val.length > 0) {
            importFailures.value = val;
            isImportFailureOpen.value = true;
        }
    },
    { immediate: true },
);

// TODO Selected Row
const selectedRows = computed(() => props.table.getSelectedRowModel().rows);
const hasSelection = computed(() => selectedRows.value.length > 0);
const deleteAllSelected = () => {
    const ids = selectedRows.value.map((row) => row.original.id);
    console.log('hapus semua ini:', ids);
    // bisa kirim ke API untuk hapus massal
};

// Filter Search
const globalFilter = ref('');
const isFiltered = computed(() => props.table.getState().columnFilters.length > 0 || globalFilter.value !== '');
const applyGlobalFilter = useDebounceFn((value) => {
    globalFilter.value = value;
    props.table.setGlobalFilter(value);
}, 300);
const resetAllFilters = () => {
    props.table.resetColumnFilters();
    globalFilter.value = '';
    props.table.setGlobalFilter(undefined);
};

// Download Data
const downloadData = async (table: any): Promise<void> => {
    const filteredRows = table.getFilteredRowModel().rows.map((row: any) => row.original);
    exportToExcel(filteredRows);
};
const exportToExcel = async (
    filteredRows: any, //
    fileName: string = 'SAKU.xlsx',
): Promise<void> => {
    try {
        // 2. Prepare cleaned data
        const cleanedData: any[] = filteredRows.map((row: any) => {
            const cleanRow: any = {};

            Object.entries(row).forEach(([key, value]) => {
                // Skip specific keys
                if (['creator', 'updater', 'created_by', 'updated_by'].includes(key)) {
                    return; // skip this key
                }

                // Handle different value types
                cleanRow[key] =
                    value === undefined || value === null
                        ? ''
                        : value instanceof Date
                          ? value.toISOString()
                          : typeof value === 'object'
                            ? JSON.stringify(value)
                            : String(value);
            });

            return cleanRow;
        });

        // 3. Create workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Filtered Data');

        // 4. Add headers and data
        if (cleanedData.length > 0) {
            // Create columns from first row keys
            worksheet.columns = Object.keys(cleanedData[0]).map((key) => ({
                header: key,
                key,
                width: key.length + 5, // Dynamic width
            }));

            // Add rows
            cleanedData.forEach((row) => {
                worksheet.addRow(row);
            });
        }

        // 5. Generate and download
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Export gagal:', error);
        throw new Error('Gagal untuk export filtered data');
    }
};
</script>

<template>
    <div>
        <!-- modal gagal import -->
        <Dialog v-model:open="isImportFailureOpen">
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Error Saat Import Data</DialogTitle>
                    <DialogDescription>
                        Terdapat {{ page.props.importFailures.length }} Baris Data Gagal Diimport, Apakah Anda Ingin Mendownload Baris yang Gagal
                        Tersebut?
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter>
                    <DialogClose as-child>
                        <Button variant="default" class="cursor-pointer" @click="exportToExcel(page.props.importFailures)"> Download Data </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        <div class="flex items-center justify-between">
            <div class="space-x-2">
                <CrudDialog
                    :form-component="formComponent"
                    :defaultRow="defaultRow"
                    :class="{ hidden: !addField }"
                    :modal-title="addDialogProps?.modalTitle"
                    :modal-sub="addDialogProps?.modalSub"
                />

                <CrudDialog
                    v-if="importComponent"
                    :form-component="importComponent"
                    :defaultRow="[
                        {
                            id: 0,
                        },
                    ]"
                    trigger-label="Import (Excel)"
                    :trigger-icon="Import"
                    modal-title="Import Data"
                    modal-sub="Silahkan Import Excel"
                />
            </div>

            <div class="flex items-center space-x-2">
                <Button
                    size="sm"
                    variant="default"
                    class="h-8 cursor-pointer rounded"
                    @click="downloadData(table)"
                    :class="{ hidden: !downloadField }"
                >
                    <Download />
                    <!-- Download Data -->
                    <span class="hidden md:block">Download (Excel)</span>
                </Button>

                <!-- TODO nanti aja, mass delete, dll. sebagai contoh lihat select di konteks-allcolumn -->
                <Button v-if="hasSelection" size="sm" variant="destructive" class="h-8 cursor-pointer rounded" @click="deleteAllSelected">
                    Hapus Data Terpilih ({{ selectedRows.length }})
                </Button>
            </div>
        </div>

        <div class="flex items-center justify-between pt-2">
            <div class="">
                <div v-if="tabs?.length">
                    <Tabs :default-value="tabs.length ? tabs[0].value : ''" class="m-0 p-0">
                        <TabsList class="bg-background m-0 rounded-t-2xl p-0">
                            <TabsTrigger
                                v-for="tab in tabs"
                                :key="tab.value"
                                :value="tab.value"
                                class="bg-background text-foreground data-[state=active]:bg-success data-[state=active]:text-success-foreground border-foreground/10 cursor-pointer rounded-t-2xl border"
                                @click="emit('changeTab', tab.value)"
                            >
                                {{ tab.label }}
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </div>

            <div class="flex items-center space-x-2">
                <div class="flex items-center space-x-2 text-sm font-medium" v-if="isFiltered">
                    Menampilkan {{ table.getFilteredRowModel().rows.length }} baris data
                </div>

                <Tooltip>
                    <TooltipTrigger as-child>
                        <Button v-if="isFiltered" variant="destructive" size="sm" class="h-8 cursor-pointer rounded-xl" @click="resetAllFilters">
                            <X />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="left" :side-offset="50">
                        <p>Hapus Semua Filter</p>
                    </TooltipContent>
                </Tooltip>

                <div class="border-primary relative w-[150px] rounded border lg:w-[200px]" :class="{ hidden: !searchField }">
                    <Search class="text-primary absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2" />
                    <Input
                        placeholder="Cari di Tabel..."
                        :model-value="globalFilter"
                        class="h-8 w-full rounded pl-8"
                        @input="applyGlobalFilter($event.target.value)"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
