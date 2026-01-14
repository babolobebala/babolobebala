<script setup lang="ts">
import CrudAutoForm from './konteks-allform.vue';
import { tableData } from './konteks-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm :row="row" :fields="['import_label', 'import']" @close="$emit('close')" create-route="mare.konteks.import" :post-method="true" />
</template>
