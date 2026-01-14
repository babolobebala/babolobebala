<script setup lang="ts">
import CrudAutoForm from './knms-allform.vue';
import { tableData } from './knms-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm :row="row" :fields="['nama', 'deskripsi', 'pic', 'kategori', 'tanggal_pelaksanaan', 'link', 'id']" @close="$emit('close')" />
</template>
