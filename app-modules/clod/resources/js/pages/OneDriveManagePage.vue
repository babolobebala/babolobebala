<!-- TODO PARAH -->
<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import Card from '@/components/ui/card/Card.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import { Head } from '@inertiajs/vue3';
import { columns } from '../components/cloud-table/cloud-column';
import CreateItems from '../components/cloud-table/cloud-view-create.vue';

const props = defineProps<{
    allData: any;
}>();

console.log('pubdasd ', props.allData);

const semuaFilterField: any[] = [];
</script>

<template>
    <Head title="Manajemen OneDrive" />
    <AppLayout judul="Manajemen OneDrive" subjudul="Menambah, Mengupdate, dan Menghapus Sharing OneDrive">
        <Card class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
            <CreateItems />

            <DataTable :data="allData" :columns="columns" :searchField="true" :filterField="semuaFilterField" :pagination="true" />
        </Card>
    </AppLayout>
</template>
