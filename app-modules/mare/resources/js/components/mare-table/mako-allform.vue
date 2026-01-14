<script setup lang="ts">
import { formatDatev2 } from '@/components/data-table/lib';
import { CrudFormProps } from '@/components/data-table/types';
import { AutoForm } from '@/components/ui/auto-form';
import { Button } from '@/components/ui/button';
import { crudOnSubmit } from '@/composables/use-crud-onsubmit';
import { computed, inject } from 'vue';
import importComponent from './import_label.vue';
import { makeSchemaWithDefaults, tableData } from './mako-schema';

const props = defineProps<CrudFormProps<tableData>>();

// OPTIONAL : KALAU ADA
const s1_kat: any = inject('MAKOPic');
const s1 = s1_kat.sort((a: any, b: any) => a.localeCompare(b));

const s2_kat: any = inject('MAKOKonteks');
const konteksOptions = (s2_kat ?? []).map((k: any) => ({
    label: `${k.ikss} — ${k.sasaran_strategis} — ${k.indikator_kinerja}`,
    value: k.id,
}));

// ini route untuk create dan update
const createRoute = computed(() => props.createRoute ?? 'mare.main.create');
const updateRoute = computed(() => props.updateRoute ?? 'mare.main.update');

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
            konteks_id: {
                label: 'IKSS :',
                component: 'foreignKey',
                options: konteksOptions,
            },

            identifikasi_no: {
                label: 'Nomor Tahapan :',
            },

            identifikasi_tahapan: {
                label: 'Tahapan :',
                component: 'textarea',
            },

            identifikasi_uraian: {
                label: 'Uraian :',
                component: 'textarea',
            },

            identifikasi_pic: {
                label: 'Penanggung Jawab :',
                component: 'multi',
                options: s1,
                addNewOptions: true,
            },

            risiko_pernyataan: {
                label: 'Pernyataan Risiko :',
                component: 'textarea',
            },

            risiko_penyebab: {
                label: 'Penyebab Risiko :',
                component: 'textarea',
            },

            risiko_dampak: {
                label: 'Dampak Risiko :',
                component: 'textarea',
            },

            risiko_levelkemungkinan: {
                label: 'Level Kemungkinan :',
                description: '1(Hampir Tidak Terjadi); 2(Jarang Terjadi); 3(Kadang Terjadi); 4(Sering Terjadi); 5(Hampir Pasti Terjadi)',
            },

            risiko_leveldampak: {
                label: 'Level Dampak :',
                description: '1(Tidak Signifikan); 2(Minor); 3(Moderat); 4(Signifikan); 5(Sangat Signifikan)',
            },

            rtp_uraian: {
                label: 'Rencana Tindak Penanganan Risiko (RTP) :',
                component: 'textarea',
            },

            rtp_output: {
                label: 'Target Output :',
                component: 'textarea',
            },

            rtp_waktu_mulai: {
                // @ts-ignore
                label: 'Waktu Mulai :',
                component: 'datev2',
            },

            rtp_waktu_selesai: {
                // @ts-ignore
                label: 'Waktu Selesai :',
                component: 'datev2',
            },

            rtp_file_path: {
                label: 'Link Bukti Dukung :',
            },

            rtp_levelkemungkinan: {
                label: 'Level Kemungkinan (Residual Harapan) :',
                description: '1(Hampir Tidak Terjadi); 2(Jarang Terjadi); 3(Kadang Terjadi); 4(Sering Terjadi); 5(Hampir Pasti Terjadi)',
            },

            rtp_leveldampak: {
                label: 'Level Dampak (Residual Harapan) :',
                description: '1(Tidak Signifikan); 2(Minor); 3(Moderat); 4(Signifikan); 5(Sangat Signifikan)',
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
