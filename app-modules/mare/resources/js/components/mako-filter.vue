<script setup lang="ts">
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { defineProps, ref, watch } from 'vue';

const props = defineProps<{
    allData: any;
    selectedData: any;
}>();

const emit = defineEmits<{
    (e: 'update:selectedData', value: string | null): void;
}>();

const selected = ref(props.selectedData);

watch(selected, (val) => {
    emit('update:selectedData', val);
});
</script>

<template>
    <Card class="flex flex-col gap-1 p-3 text-xs">
        <div class="mb-2 font-bold">FILTER KONTEKS BERDASARKAN RENCANA STRATEGIS (RENSTRA)</div>
        <!-- FILTER IKSS -->
        <div class="flex flex-col gap-2 md:flex-row md:items-center">
            <label class="font-medium whitespace-nowrap md:w-48">IKSS:</label>
            <Select v-model="selected">
                <SelectTrigger class="h-2 w-full cursor-pointer rounded border text-xs">
                    <SelectValue placeholder="Pilih IKSS" />
                </SelectTrigger>
                <SelectContent class="max-h-60 overflow-y-auto text-xs">
                    <SelectGroup>
                        <SelectItem class="cursor-pointer text-xs" :value="null">Semua Data</SelectItem>
                        <SelectItem class="cursor-pointer text-xs" v-for="k in allData" :key="k.id" :value="k.id.toString()">
                            {{ k.ikss }}
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
        <div class="flex flex-col gap-2 md:flex-row md:items-center">
            <label class="font-medium whitespace-nowrap md:w-48">Sasaran Strategis:</label>
            <Select v-model="selected">
                <SelectTrigger class="h-2 w-full cursor-pointer rounded border text-xs">
                    <SelectValue placeholder="Pilih IKSS" />
                </SelectTrigger>
                <SelectContent class="max-h-60 overflow-y-auto text-xs">
                    <SelectGroup>
                        <SelectItem class="cursor-pointer text-xs" :value="null">Semua Data</SelectItem>
                        <SelectItem class="cursor-pointer text-xs" v-for="k in allData" :key="k.id" :value="k.id.toString()">
                            {{ k.sasaran_strategis }}
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>

        <div class="flex flex-col gap-2 md:flex-row md:items-center">
            <label class="font-medium whitespace-nowrap md:w-48">Indikator Kinerja:</label>
            <Select v-model="selected">
                <SelectTrigger class="h-2 w-full cursor-pointer rounded border text-xs">
                    <SelectValue placeholder="Pilih IKSS" />
                </SelectTrigger>
                <SelectContent class="max-h-60 overflow-y-auto text-xs">
                    <SelectGroup>
                        <SelectItem class="cursor-pointer text-xs" :value="null">Semua Data</SelectItem>
                        <SelectItem class="cursor-pointer text-xs" v-for="k in allData" :key="k.id" :value="k.id.toString()">
                            {{ k.indikator_kinerja }}
                        </SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    </Card>
</template>
