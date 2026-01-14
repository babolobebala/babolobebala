<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { DialogClose, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';
import { ref } from 'vue';

interface Props {
    id: number | string;
    title?: string;
    description?: string;
    routeName: string; // nama route laravel
}

const props = defineProps<Props>();
const emit = defineEmits<{ (e: 'deleted'): void }>();

const isLoading = ref(false);

function handleRemove() {
    isLoading.value = true;
    router.delete(route(props.routeName, { id: props.id }), {
        onSuccess: () => {
            toast({
                title: 'Hapus berhasil!',
                class: 'bg-success border-success text-success-foreground',
                description: props.description ?? 'Data berhasil dihapus',
            });
            emit('deleted');
        },
        onError: (errors: any) => {
            toast({
                title: 'Error',
                variant: 'destructive',
                description: Object.values(errors).join(', '),
            });
        },
        onFinish: () => {
            isLoading.value = false;
        },
    });
}
</script>

<template>
    <div>
        <DialogTitle>{{ props.title ?? 'Hapus Data' }}</DialogTitle>
        <DialogDescription class="mt-2 font-medium">
            {{ props.description ?? 'Anda yakin ingin menghapus data ini? Aksi ini tidak bisa dibatalkan.' }}
        </DialogDescription>

        <DialogFooter>
            <DialogClose as-child>
                <Button variant="outline" class="cursor-pointer">Batal</Button>
            </DialogClose>

            <DialogClose as-child>
                <Button variant="destructive" class="cursor-pointer" :disabled="isLoading" @click="handleRemove">
                    {{ isLoading ? 'Menghapus...' : 'Hapus' }}
                </Button>
            </DialogClose>
        </DialogFooter>
    </div>
</template>
