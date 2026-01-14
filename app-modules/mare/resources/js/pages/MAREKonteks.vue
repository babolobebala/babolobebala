<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import { Card } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout.vue';
import { media } from '@/lib/page';
import { Head } from '@inertiajs/vue3';
import { ref } from 'vue';
import { useColumns1 } from '../components/konteks-table/konteks-column1';
import CRUDForm from '../components/konteks-table/konteks-form1.vue';
import ImportForm from '../components/konteks-table/konteks-form2.vue';
import { defaultNull } from '../components/konteks-table/konteks-schema';

const props = defineProps<{
    allData: any;
}>();

const columnsValue = {};
const columnsLabel = {};

const currentColumns = ref(useColumns1(columnsValue, columnsLabel));
const currentSubjudul = ref('Daftar Sasaran Strategis dan Indikator Kinerja Renstra Untuk Pemetaan Manajemen Risiko');
</script>

<template>
    <Head title="Manajemen Risiko: Analisis Rencana Strategis (Mr.Astra)" />
    <AppLayout judul="Manajemen Risiko: Analisis Rencana Strategis (Mr.Astra)" :subjudul="currentSubjudul" :logo="media + 'img/logo/mr_astra.png'">
        <Card class="flex flex-col gap-1 p-3">
            <div class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
                <DataTable
                    :data="props.allData"
                    :columns="currentColumns"
                    :search-field="true"
                    :add-field="true"
                    :addDialogProps="{
                        modalTitle: 'Tambah Konteks Risiko',
                    }"
                    :download-field="true"
                    :import-field="true"
                    :form-component="CRUDForm"
                    :import-component="ImportForm"
                    :default-row="defaultNull"
                />
            </div>
        </Card>
    </AppLayout>
</template>
