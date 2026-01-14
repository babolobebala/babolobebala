<script setup lang="ts">
import { AutoForm } from '@/components/ui/auto-form';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';
import { inject } from 'vue';
import * as z from 'zod';
import { tableData } from './role-schema';

const { user } = defineProps<{
    user: tableData;
}>();

const roleUser: any = inject('roleUser');
const rolePermission: any = inject('rolePermission');

const s1 = roleUser.sort((a: any, b: any) => a.localeCompare(b));
const s2 = rolePermission.sort((a: any, b: any) => a.localeCompare(b));

const schema = z.object({
    role: z.string().default(user.role),
    description: z.string().default(user.description),
    user: z.array(z.string()).default(user.users),
    permission: z.array(z.string()).default(user.permissions),
});

const isRoleEmpty = user.role == '';

const emits = defineEmits<{
    (e: 'close'): void;
}>();

function onSubmit(values: Record<string, any>) {
    if (isRoleEmpty) {
        router.post('role-manage/create', values, {
            onSuccess: () => {
                toast({
                    title: 'Create berhasil!',
                    description: 'Role baru berhasil dibuat',
                });
            },
            onError: (errors) => {
                toast({
                    title: 'Error',
                    description: Object.values(errors).join(', '),
                });
            },
        });
    } else {
        router.put('role-manage/update', values, {
            onSuccess: () => {
                toast({
                    title: 'Update berhasil!',
                    description: 'Role dan permission telah disinkronisasi',
                });
            },
            onError: (errors) => {
                toast({
                    title: 'Error',
                    description: Object.values(errors).join(', '),
                });
            },
        });
    }
    emits('close');
}
</script>

<template>
    <AutoForm
        class="space-y-6"
        @submit="onSubmit"
        :schema="schema"
        :field-config="{
            role: {
                label: 'Nama Role :',
                inputProps: {
                    disabled: !isRoleEmpty,
                },
            },
            description: {
                label: 'Deskripsi Role :',
                component: 'textarea',
            },
            user: {
                label: 'Kelola User yang Diberikan Role :',
                component: 'multi',
                options: s1,
                searchOptions: true,
            },
            permission: {
                label: 'Kelola Permission yang Diberikan Role :',
                component: 'multi',
                options: s2,
                searchOptions: true,
            },
        }"
    >
        <Button type="submit" size="sm" class="h-8 cursor-pointer rounded-xl"> Submit </Button>
    </AutoForm>
</template>
