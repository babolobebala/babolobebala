<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import { Card } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout.vue';
import { media } from '@/lib/page';
import { Head } from '@inertiajs/vue3';
import { ref } from 'vue';
import { useColumns1 } from '../components/invs-table/invs-column1';
import { useColumns2 } from '../components/invs-table/invs-column2';
import CRUDForm from '../components/invs-table/invs-form.vue';
import { defaultNull } from '../components/invs-table/invs-schema';

const props = defineProps<{
    allData: any;
}>();

const columnsValue = {
    status_inovasi: ['Baru', 'Lama'],
    status_pengajuan: ['Diajukan', 'Ditolak', 'Disetujui'],
    status_tindaklanjut: ['Belum', 'Sudah'],
};
const columnsLabel = {
    status_inovasi: 'Status Inovasi',
    status_pengajuan: 'Status Pengajuan',
    status_tindaklanjut: 'Status Tindak Lanjut',
};

const currentColumns = ref(useColumns1(columnsValue, columnsLabel));
const currentSubjudul = ref('Daftar seluruh pengajuan inovasi yang telah dibuat oleh tim atau individu');

// OPTIONAL1: KALAU MAU PAKAI TAB TABAN
const tabs = [
    {
        label: 'Pengajuan Inovasi',
        value: 'pengajuan',
        columns: useColumns1(columnsValue, columnsLabel),
        subjudul: 'Daftar seluruh pengajuan inovasi yang telah dibuat oleh tim atau individu',
    },
    {
        label: 'File Pendukung Inovasi',
        value: 'filedukung',
        columns: useColumns2(columnsValue, columnsLabel),
        subjudul: 'Kumpulan file pendukung terkait inovasi yang diajukan',
    },
];
function handleTabChange(tabValue: string) {
    const tabConfig = tabs.find((t) => t.value === tabValue);
    if (tabConfig) {
        currentColumns.value = tabConfig.columns;
        currentSubjudul.value = tabConfig.subjudul;
    }
}
// END OF OPTIONAL1
</script>

<template>
    <Head title="Katalog Repositori Inovasi (Kreasi)" />
    <AppLayout judul="Katalog Repositori Inovasi (Kreasi)" :subjudul="currentSubjudul" :logo="media + 'img/logo/kreasi.png'">
        <Card class="flex flex-col gap-1 p-3">
            <div class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
                <DataTable
                    :data="props.allData"
                    :columns="currentColumns"
                    :search-field="true"
                    :add-field="true"
                    :addDialogProps="{
                        modalTitle: 'Tambah Pengajuan Inovasi',
                    }"
                    :download-field="true"
                    :import-field="false"
                    :form-component="CRUDForm"
                    :default-row="defaultNull"
                    :tabs="tabs"
                    @changeTab="handleTabChange"
                />
            </div>
        </Card>
    </AppLayout>
</template>
