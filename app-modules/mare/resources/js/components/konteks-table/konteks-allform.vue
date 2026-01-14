<script setup lang="ts">
import { formatDatev2 } from '@/components/data-table/lib';
import { CrudFormProps } from '@/components/data-table/types';
import { AutoForm } from '@/components/ui/auto-form';
import { Button } from '@/components/ui/button';
import { crudOnSubmit } from '@/composables/use-crud-onsubmit';
import { computed } from 'vue';
import importComponent from './import_label.vue';
import { makeSchemaWithDefaults, tableData } from './konteks-schema';

const props = defineProps<CrudFormProps<tableData>>();

// ini route untuk create dan update
const createRoute = computed(() => props.createRoute ?? 'mare.konteks.create');
const updateRoute = computed(() => props.updateRoute ?? 'mare.konteks.update');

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
    ['rtp_waktu_mulai', 'rtp_waktu_selesai'].forEach((key) => {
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
        successMessage: postMethod ? 'Konteks Baru Berhasil Dibuat' : 'Data Konteks Berhasil Diperbarui',
    });
}
</script>

<template>
    <AutoForm
        class="space-y-6"
        @submit="onSubmit"
        :schema="schema"
        :field-config="{
            ikss: {
                label: 'IKSS :',
            },

            sasaran_strategis: {
                label: 'Sasaran Strategis :',
                component: 'textarea',
            },

            indikator_kinerja: {
                label: 'Indikator Kinerja :',
                component: 'textarea',
            },

            id: {
                component: 'idv2',
            },

            // Addition import
            import: {
                label: 'File Import (excel) :',
                component: 'filev2',
            },
            import_label: {
                hideLabel: true,
                component: 'customComponent',
                options: importComponent,
            },
        }"
    >
        <Button type="submit" size="sm" class="h-8 cursor-pointer rounded-xl"> Submit </Button>
    </AutoForm>
</template>
