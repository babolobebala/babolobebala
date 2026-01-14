<script setup lang="ts">
import CrudAutoForm from './mako-allform.vue';
import { tableData } from './mako-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm
        :row="row"
        :fields="['konteks_id', 'identifikasi_no', 'identifikasi_tahapan', 'identifikasi_uraian', 'identifikasi_pic', 'id']"
        @close="$emit('close')"
    />
</template>
