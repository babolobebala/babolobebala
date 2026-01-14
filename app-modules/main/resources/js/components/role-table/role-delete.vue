<script lang="ts" setup>
import { Button } from '@/components/ui/button';
import { DialogClose, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';
import { tableData } from './role-schema';

const { user } = defineProps<{
    user: tableData;
}>();

const emits = defineEmits<{
    (e: 'remove'): void;
}>();

function handleRemove() {
    router.delete(`role-manage/delete/${user.role}`, {
        onSuccess: () => {
            toast({
                title: 'Hapus berhasil!',
                description: 'Berhasil Hapus Role ' + user.role,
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
        <DialogTitle> Hapus Role : {{ user.role }} </DialogTitle>
        <DialogDescription class="mt-2 font-medium"> Anda Akan Menghapus Role {{ user.role }}. Aksi Ini Tidak Bisa Dibatalkan </DialogDescription>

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
