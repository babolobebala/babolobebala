<script setup lang="ts">
import CrudAutoForm from './invs-allform.vue';
import { tableData } from './invs-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm :row="row" :fields="['tanggal_estimasi_dimulai', 'tanggal_estimasi_selesai', 'id']" @close="$emit('close')" />
</template>
