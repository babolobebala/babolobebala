<script lang="ts" setup>
import { DialogDescription, DialogHeader, DialogScrollContent, DialogTitle } from '@/components/ui/dialog';
import CRUDForm from './role-crudform.vue';
import { tableData } from './role-schema';

const { user } = defineProps<{
    user: tableData;
}>();

defineEmits(['close']);
</script>

<template>
    <DialogScrollContent class="sm:max-w-[425px]">
        <DialogHeader>
            <DialogTitle> {{ user.role == '' ? 'Tambah Role' : `Kelola Role : ${user.role}` }}</DialogTitle>
            <DialogDescription>
                {{
                    user.role == ''
                        ? 'Tambah Role, Tambah Deskripsi, Kelola User, Kelola Permission'
                        : 'Edit Deskripsi, Kelola User, Kelola Permission'
                }}
                Edit Deskripsi, Kelola User, Kelola Permission
            </DialogDescription>
        </DialogHeader>
        <CRUDForm :user="user" @close="$emit('close')" />
    </DialogScrollContent>
</template>

<style scoped></style>
