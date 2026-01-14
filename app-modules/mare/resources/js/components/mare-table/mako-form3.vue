<script setup lang="ts">
import CrudAutoForm from './mako-allform.vue';
import { tableData } from './mako-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm
        :row="row"
        :fields="[
            'rtp_uraian',
            'rtp_output',
            'rtp_waktu_mulai',
            'rtp_waktu_selesai',
            'rtp_levelkemungkinan',
            'rtp_leveldampak',
            'rtp_file_path',
            'id',
        ]"
        @close="$emit('close')"
    />
</template>
