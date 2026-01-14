<script setup lang="ts">
import { AutoForm } from '@/components/ui/auto-form';
import { DependencyType, EnumValues } from '@/components/ui/auto-form/interface';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { router } from '@inertiajs/vue3';
import { toTypedSchema } from '@vee-validate/zod';
import { useForm } from 'vee-validate';
import * as z from 'zod';
import { tableData } from './cloud-schema';

const { user } = defineProps<{
    user: tableData;
}>();

// TODO parah
const s1 = ['1', '2', '3', '5'] as [string, ...string[]];
const s2 = ['aa', 'asfas', 'Satu satu'] as [string, ...string[]];

const opsi1 = (s: string): EnumValues => {
    return s === 'personal' ? s1 : s2;
};

const schema = z.object({
    nama: z.string().default(user.nama),
    link: z.string().default(user.link),
    jenis: z.enum(['personal', 'kolaboratif']).default(user.jenis),
    id_jenis: z.array(z.string()),
    akses: z.enum(['edit', 'view']).default(user.akses),
    id: z.number().default(user.id),
});

const form = useForm({
    validationSchema: toTypedSchema(schema),
});

const isItemEmpty = user.id == 0 ? true : false;
const emits = defineEmits<{
    (e: 'close'): void;
}>();

// TODO
function onSubmit(values: Record<string, any>) {
    if (isItemEmpty) {
        router.post('cloud-manage/create', values, {
            onSuccess: () => {
                toast({
                    title: 'Create berhasil!',
                    description: 'Item baru berhasil dibuat',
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
        router.put('cloud-manage/update', values, {
            onSuccess: () => {
                toast({
                    title: 'Update berhasil!',
                    description: 'Item berhasil diubah',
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
        :form="form"
        :field-config="{
            nama: {
                label: 'Nama Folder',
            },

            link: {
                label: 'Link',
            },

            jenis: {
                label: 'jenis',

                inputProps: {
                    class: 'hidden',
                },
            },

            id_jenis: {
                label: 'HARUSNYA HIDDEN',
                component: 'select',
            },

            akses: {
                label: 'Akses',
            },

            id: {
                component: 'idv2',
            },
        }"
        :dependencies="[
            {
                sourceField: 'jenis',
                type: DependencyType.SETS_OPTIONS,
                targetField: 'id_jenis',
                when: (jenis) => !!jenis,
                options: opsi1(form.values.jenis ?? ''),
            },
        ]"
    >
        <Button type="submit" size="sm" class="h-8 cursor-pointer rounded-xl"> Submit </Button>
    </AutoForm>
</template>
