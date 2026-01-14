<script setup lang="ts">
import CrudAutoForm from './invs-allform.vue';
import { tableData } from './invs-schema';
const { row } = defineProps<{ row: tableData }>();

// Disini kita cuma memanfaatkan create-route sebenarnya.
</script>

<template>
    <CrudAutoForm
        :row="row"
        :fields="['file_form', 'file_deskripsi', 'id']"
        create-route="invs.main.file"
        :post-method="true"
        @close="$emit('close')"
    />
</template>
