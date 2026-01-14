<script lang="ts" setup>
import { DialogDescription, DialogHeader, DialogScrollContent, DialogTitle } from '@/components/ui/dialog';
import CRUDForm from './cloud-crudform.vue';
import { tableData } from './cloud-schema';

const { user } = defineProps<{
    user: tableData;
}>();

defineEmits(['close']);
</script>

<template>
    <DialogScrollContent class="sm:max-w-[425px]">
        <DialogHeader>
            <DialogTitle> {{ user.id == 0 ? 'Tambah Link Drive' : `Edit Link Drive` }}</DialogTitle>
            <DialogDescription>
                {{ user.id == 0 ? 'Tambah Link Drive yang Bisa Diakses' : `Edit Link Drive yang Bisa Diakses` }}
            </DialogDescription>
        </DialogHeader>
        <CRUDForm :user="user" @close="$emit('close')" />
    </DialogScrollContent>
</template>

<style scoped></style>
