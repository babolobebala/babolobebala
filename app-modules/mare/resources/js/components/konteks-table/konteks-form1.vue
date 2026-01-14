<script setup lang="ts">
import CrudAutoForm from './konteks-allform.vue';
import { tableData } from './konteks-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm :row="row" :fields="['ikss', 'indikator_kinerja', 'sasaran_strategis', 'id']" @close="$emit('close')" />
</template>
