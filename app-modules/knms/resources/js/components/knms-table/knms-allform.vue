<script setup lang="ts">
import { formatDatev2 } from '@/components/data-table/lib';
import { CrudFormProps } from '@/components/data-table/types';
import { AutoForm } from '@/components/ui/auto-form';
import { Button } from '@/components/ui/button';
import { crudOnSubmit } from '@/composables/use-crud-onsubmit';
import { computed, inject } from 'vue';
import { makeSchemaWithDefaults, tableData } from './knms-schema';

const props = defineProps<CrudFormProps<tableData>>();

// OPTIONAL : KALAU ADA
const s1_kat: any = inject('KNMSKategori');
const s1 = s1_kat.sort((a: any, b: any) => a.localeCompare(b));

// ini route untuk create dan update
const createRoute = computed(() => props.createRoute ?? 'knms.main.create');
const updateRoute = computed(() => props.updateRoute ?? 'knms.main.update');

// post method Ini kalau dia item baru, atau memang kita definisikan seperti itu.
let postMethod = props.row.id == 0;
if (props.postMethod) {
    postMethod = props.postMethod;
}

const emits = defineEmits<{ (e: 'close'): void }>();
const { submit } = crudOnSubmit(emits);
const schema = makeSchemaWithDefaults(props.row, props.fields);

function onSubmit(values: Record<string, any>) {
    // Khusus Tanggal
    ['tanggal_pelaksanaan'].forEach((key) => {
        if (values[key]) {
            values[key] = formatDatev2(values[key]);
        } else {
            delete values[key];
        }
    });

    submit(values, {
        postMethod: postMethod,
        createRoute: createRoute.value,
        updateRoute: updateRoute.value,
        successMessage: postMethod ? 'Pengajuan Inovasi Baru Berhasil Dibuat' : 'Data Inovasi Berhasil Diperbarui',
    });
}
</script>

<template>
    <AutoForm
        class="space-y-6"
        @submit="onSubmit"
        :schema="schema"
        :field-config="{
            nama: {
                label: 'Nama :',
            },
            deskripsi: {
                label: 'Deskripsi :',
                component: 'textarea',
            },
            pic: {
                label: 'Person In Charge (PIC) :',
                component: 'textarea',
            },
            kategori: {
                label: 'Kategori :',
                component: 'multi',
                options: s1,
                addNewOptions: true,
            },
            tanggal_pelaksanaan: {
                label: 'Tanggal Pelaksanaan :',
                component: 'datev2',
            },
            link: {
                label: 'Link :',
                component: 'json',
            },
            id: {
                component: 'idv2',
            },
        }"
    >
        <Button type="submit" size="sm" class="h-8 cursor-pointer rounded-xl"> Submit </Button>
    </AutoForm>
</template>
