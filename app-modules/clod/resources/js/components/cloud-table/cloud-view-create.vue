<script lang="ts" setup>
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { UserRoundPlus } from 'lucide-vue-next';
import { ref } from 'vue';
import ItemResource from './cloud-crud.vue';

const isOpen = ref(false);
</script>

<template>
    <Dialog v-model:open="isOpen">
        <DialogTrigger as-child>
            <Button size="sm" class="mb-2 h-8 cursor-pointer rounded-xl">
                <UserRoundPlus />
                Tambah Drive
            </Button>
        </DialogTrigger>

        <DialogContent>
            <ItemResource
                :user="{
                    id: 0,
                    nama: '',
                    link: '',
                    jenis: 'kolaboratif',
                    id_jenis: [],
                    akses: 'edit',
                    created_by: '',
                    updated_by: '',
                }"
                @close="isOpen = false"
            />
        </DialogContent>
    </Dialog>
</template>

<style scoped></style>
