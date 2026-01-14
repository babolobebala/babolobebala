<script setup lang="ts">
import CrudAutoForm from './mako-allform.vue';
import { tableData } from './mako-schema';
const { row } = defineProps<{ row: tableData }>();
</script>

<template>
    <CrudAutoForm :row="row" :fields="['import_label', 'import']" create-route="mare.main.import" :post-method="true" @close="$emit('close')" />
</template>
