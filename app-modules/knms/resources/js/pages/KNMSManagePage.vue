<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import { Card } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout.vue';
import { media } from '@/lib/page';
import { Head } from '@inertiajs/vue3';
import { provide, ref } from 'vue';
import { useColumns1 } from '../components/knms-table/knms-column';
import CRUDForm from '../components/knms-table/knms-form.vue';
import { defaultNull } from '../components/knms-table/knms-schema';

const props = defineProps<{
    allData: any;
    KNMSKategori: any;
}>();
provide('KNMSKategori', props.KNMSKategori);

const columnsValue = {
    kategori: props.KNMSKategori,
};
const columnsLabel = {
    kategori: 'Kategori',
};

const currentColumns = ref(useColumns1(columnsValue, columnsLabel));

console.log('ksakdas', props.KNMSKategori);
const currentSubjudul = ref('Arsip Digital Pengetahuan dan Kegiatan');
</script>

<template>
    <Head title="Knowledge Management System (KMS)" />
    <AppLayout judul="Knowldege Management System (KMS)" :subjudul="currentSubjudul" :logo="media + 'img/logo/saku.png'">
        <Card class="flex flex-col gap-1 p-3">
            <div class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
                <DataTable
                    :data="props.allData"
                    :columns="currentColumns"
                    :search-field="true"
                    :add-field="true"
                    :addDialogProps="{
                        modalTitle: 'Tambah Knowledge',
                    }"
                    :download-field="true"
                    :import-field="false"
                    :form-component="CRUDForm"
                    :default-row="defaultNull"
                />
            </div>
        </Card>
    </AppLayout>
</template>
