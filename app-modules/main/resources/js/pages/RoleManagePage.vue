<script setup lang="ts">
import DataTable from '@/components/data-table/data-table.vue';
import Card from '@/components/ui/card/Card.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import { Head } from '@inertiajs/vue3';
import { provide } from 'vue';
import { columns } from '../components/role-table/role-column';
import CreateItems from '../components/role-table/role-view-create.vue';

const props = defineProps<{
    allData: any;
    allUser: any;
    allPermission: any;
}>();

provide('roleUser', props.allUser);
provide('rolePermission', props.allPermission);

const semuaFilterField = [
    {
        key: 'permissions',
        item: props.allPermission.map((name: any) => ({
            label: name,
            value: name,
        })),
    },
    {
        key: 'users',
        item: props.allUser.map((name: any) => ({
            label: name,
            value: name,
        })),
    },
];

console.log('ini semua lo', semuaFilterField);
</script>

<template>
    <Head title="Manajemen Role" />
    <AppLayout judul="Manajemen Role" subjudul="Menambah, Mengupdate, dan Menghapus Role serta Permission dari User">
        <Card class="w-[calc(100svw-2rem)] overflow-x-auto rounded-none border-none md:w-full">
            <CreateItems />
            <DataTable :data="allData" :columns="columns" :searchField="true" :filterField="semuaFilterField" :pagination="true" />
        </Card>
    </AppLayout>
</template>
