<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import { Card } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout.vue';
import { media } from '@/lib/page';
import { Head } from '@inertiajs/vue3';
import { computed, provide, ref } from 'vue';
import DataDashboard from '../components/mako-dashboard.vue';
import DataFilter from '../components/mako-filter.vue';
import { useColumns1 } from '../components/mare-table/mako-column1';
import { useColumns2 } from '../components/mare-table/mako-column2';
import { useColumns3 } from '../components/mare-table/mako-column3';
import CRUDForm from '../components/mare-table/mako-form1.vue';
import ImportForm from '../components/mare-table/mako-form4.vue';
import { defaultNull } from '../components/mare-table/mako-schema';

const props = defineProps<{
    allData: any;
    allKonteks: any;
    MAKOPic: any;
}>();
provide('MAKOPic', props.MAKOPic);
provide('MAKOKonteks', props.allKonteks);

const columnsValue = {
    identifikasi_pic: props.MAKOPic,
    status_pengajuan: ['Diajukan', 'Ditolak', 'Disetujui'],
    status_tindaklanjut: ['Belum', 'Sudah'],
};
const columnsLabel = {
    identifikasi_pic: 'Penanggung Jawab',
    status_pengajuan: 'Status Pengajuan',
    status_tindaklanjut: 'Status Penanganan',
};

const currentColumns = ref(useColumns1(columnsValue, columnsLabel));
const currentSubjudul = ref('Identifikasi Risiko');

// OPTIONAL1: KALAU MAU PAKAI TAB TABAN
const tabs = [
    {
        label: 'Identifikasi Risiko',
        value: 'identifikasi',
        columns: useColumns1(columnsValue, columnsLabel),
        subjudul: 'Identifikasi Risiko',
    },
    {
        label: 'Analisis Risiko',
        value: 'analisis',
        columns: useColumns2(columnsValue, columnsLabel),
        subjudul: 'Analisis Risiko',
    },
    {
        label: 'Penanganan Risiko',
        value: 'penanganan',
        columns: useColumns3(columnsValue, columnsLabel),
        subjudul: 'Penanganan Risiko',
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

// ADDITION KHUSUS MAKO
const selectedKonteks = ref<null | string>(null);
const currentData = computed(() => {
    if (!selectedKonteks.value) {
        return props.allData;
    }
    return props.allData.filter((d: any) => d.konteks_id?.toString() === selectedKonteks.value);
});
// ADDITION KHUSUS MAKO
</script>

<template>
    <Head title="Manajemen Risiko: Analisis Rencana Strategis (Mr.Astra)" />
    <AppLayout judul="Manajemen Risiko: Analisis Rencana Strategis (Mr.Astra)" :subjudul="currentSubjudul" :logo="media + 'img/logo/mr_astra.png'">
        <DataFilter :all-data="allKonteks" v-model:selectedData="selectedKonteks" />
        <DataDashboard :all-data="currentData" />
        <Card class="flex flex-col gap-1 p-3">
            <div class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
                <DataTable
                    :data="currentData"
                    :columns="currentColumns"
                    :search-field="true"
                    :add-field="true"
                    :addDialogProps="{
                        modalTitle: 'Tambah Pengajuan Risiko',
                    }"
                    :download-field="true"
                    :import-field="true"
                    :form-component="CRUDForm"
                    :import-component="ImportForm"
                    :default-row="defaultNull"
                    :tabs="tabs"
                    @changeTab="handleTabChange"
                />
            </div>
        </Card>
    </AppLayout>
</template>
