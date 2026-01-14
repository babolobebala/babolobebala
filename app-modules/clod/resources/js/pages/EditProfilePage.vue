<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/toast';
import ToastAction from '@/components/ui/toast/ToastAction.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import { Head, useForm, usePage } from '@inertiajs/vue3';
import { Folder } from 'lucide-vue-next';
import { h, watch } from 'vue';
import { OneDriveItem, PageProps } from '../types/types';

const page = usePage<PageProps>();

defineProps<{
    oneDriveData: OneDriveItem[];
}>();

const form = useForm({
    email_onedrive: page.props.user.email_onedrive,
});

const submit = () => {
    form.put(route('cloud.editmail'), {
        preserveScroll: true,
    });
};

watch(
    () => page.props.flash,
    (newFlash) => {
        if (newFlash) {
            const isError = newFlash.toLowerCase().includes('gagal');

            toast({
                title: isError ? 'Error' : 'Success',
                description: newFlash,
                variant: isError ? 'destructive' : 'default',
                action: isError ? h(ToastAction, { altText: 'Coba lagi' }, 'Coba Lagi') : undefined,
            });
            page.props.flash = undefined;
        }
    },
);
</script>

<template>
    <Head title="Edit Profile User" />
    <AppLayout judul="Edit User Profile" subjudul="Mengedit Informasi Profil User">
        <div class="mt-2"></div>
        <div class="grid w-full max-w-sm items-center gap-1.5">
            <Label for="email">Update Email : </Label>

            <div class="flex w-full max-w-sm items-center gap-1.5">
                <Input id="email_onedrive" type="email" v-model="form.email_onedrive" />
                <Button @click="submit" :disabled="form.processing"> Submit </Button>
            </div>
        </div>

        <div class="mt-5"></div>
        <div class="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Link Tidak Dapat Diakses? Lapor Dengan Menekan Tombol Dibawah :
        </div>
        <Button v-for="(item, index) in oneDriveData" :key="index" asChild variant="destructive" class="mb-1 w-40 justify-start">
            <a href="" target="_blank">
                <Folder class="h-4 w-4" />
                {{ item.label }}
            </a>
        </Button>
    </AppLayout>
</template>
