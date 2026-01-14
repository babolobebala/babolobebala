<script setup lang="ts">
import CrudAutoForm from './mako-allform.vue';
import { tableData } from './mako-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm
        :row="row"
        :fields="['risiko_pernyataan', 'risiko_penyebab', 'risiko_dampak', 'risiko_levelkemungkinan', 'risiko_leveldampak', 'id']"
        @close="$emit('close')"
    />
</template>
