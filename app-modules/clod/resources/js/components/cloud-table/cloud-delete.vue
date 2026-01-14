<script lang="ts" setup>
import { Button } from '@/components/ui/button';
import { DialogClose, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';
import { tableData } from './cloud-schema';

const { user } = defineProps<{
    user: tableData;
}>();

const emits = defineEmits<{
    (e: 'remove'): void;
}>();

function handleRemove() {
    router.delete(`cloud-manage/delete/${user.id}`, {
        onSuccess: () => {
            toast({
                title: 'Hapus berhasil!',
                description: 'Berhasil Hapus Link OneDrive',
            });
        },
        onError: (errors: any) => {
            toast({
                title: 'Error',
                description: Object.values(errors).join(', '),
            });
        },
    });
    emits('remove');
}
</script>

<template>
    <div>
        <DialogTitle> Link OneDrive: {{ user.nama }} </DialogTitle>
        <DialogDescription class="mt-2 font-medium">
            Anda Akan Menghapus Link OneDrive {{ user.nama }}. Aksi Ini Tidak Bisa Dibatalkan
        </DialogDescription>

        <DialogFooter>
            <DialogClose as-child>
                <Button variant="outline" class="cursor-pointer"> Batal </Button>
            </DialogClose>

            <DialogClose as-child>
                <Button variant="destructive" class="cursor-pointer" @click="handleRemove"> Hapus </Button>
            </DialogClose>
        </DialogFooter>
    </div>
</template>

<style scoped></style>
