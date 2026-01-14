<script setup lang="ts">
import { formatDatev2 } from '@/components/data-table/lib';
import { CrudFormProps } from '@/components/data-table/types';
import { AutoForm } from '@/components/ui/auto-form';
import { Button } from '@/components/ui/button';
import { crudOnSubmit } from '@/composables/use-crud-onsubmit';
import { computed } from 'vue';
import { makeSchemaWithDefaults, tableData } from './invs-schema';

const props = defineProps<CrudFormProps<tableData>>();

// ini route untuk create dan update
const createRoute = computed(() => props.createRoute ?? 'invs.main.create');
const updateRoute = computed(() => props.updateRoute ?? 'invs.main.update');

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
    ['tanggal_pengajuan', 'tanggal_estimasi_dimulai', 'tanggal_estimasi_selesai'].forEach((key) => {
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
            nama_inovasi: {
                label: 'Nama Inovasi :',
            },
            deskripsi_inovasi: {
                label: 'Deskripsi :',
                component: 'textarea',
            },
            nama_inovator: {
                label: 'Nama Inovator :',
            },
            status_inovasi: {
                label: 'Status Inovasi :',
            },
            tanggal_pengajuan: {
                label: 'Tanggal Pengajuan :',
                component: 'datev2',
            },
            tanggal_estimasi_dimulai: {
                label: 'Tanggal Estimasi Dimulai :',
                component: 'datev2',
            },
            tanggal_estimasi_selesai: {
                label: 'Tanggal Estimasi Selesai :',
                component: 'datev2',
            },

            file_form: {
                label: 'Form Pengajuan Inovasi (pdf) :',
                component: 'filev2',
            },

            file_deskripsi: {
                label: 'Deskripsi Inovasi (pdf) :',
                component: 'filev2',
            },
            id: {
                component: 'idv2',
            },
        }"
    >
        <Button type="submit" size="sm" class="h-8 cursor-pointer rounded-xl"> Submit </Button>
    </AutoForm>
</template>
