<script setup lang="ts">
import CrudAutoForm from './invs-allform.vue';
import { tableData } from './invs-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm
        :row="row"
        :fields="['nama_inovasi', 'deskripsi_inovasi', 'status_inovasi', 'nama_inovator', 'tanggal_pengajuan', 'id']"
        @close="$emit('close')"
    />
</template>
