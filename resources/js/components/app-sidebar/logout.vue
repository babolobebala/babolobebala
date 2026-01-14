<script setup lang="ts">
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

const props = defineProps<{
    data: any;
}>();
</script>

<template>
    <Dialog>
        <DialogTrigger as-child>
            <Button variant="default" class="h-9 cursor-pointer rounded"> Logout </Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-md">
            <DialogHeader>
                <DialogTitle class="mx-auto"> Apakah Anda yakin ingin keluar?</DialogTitle>
                <DialogDescription class="mx-auto">
                    Keluar dari aplikasi SAKU sebagai
                    <span class="font-medium">
                        {{ props.data.email }}
                    </span>
                    , aksi ini tidak bisa dibatalkan
                </DialogDescription>
            </DialogHeader>
            <DialogFooter class="sm:justify-start">
                <div class="mx-auto flex flex-col">
                    <div>
                        <Button type="button" class="w-xs cursor-pointer rounded-lg" variant="default" as-child>
                            <a :href="route('logout')"> Keluar </a>
                        </Button>
                    </div>

                    <DialogClose as-child>
                        <Button type="button" class="border-foreground mt-2 w-xs cursor-pointer rounded-lg border" variant="outline"> Batal </Button>
                    </DialogClose>
                </div>
            </DialogFooter>
        </DialogContent>
    </Dialog>
</template>
