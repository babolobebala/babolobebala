<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue';

import SortSelect from '@/components/sort-select/index.vue';
import { TSort } from '@/components/sort-select/types';
import { Input } from '@/components/ui/input';
import { Head } from '@inertiajs/vue3';
import { ref, watch } from 'vue';
import AppCard from '../components/app-card.vue';
import apps from '../data/apps';

const appList = ref(apps);

const searchTerm = ref('');

const sort = ref<TSort>('asc');

watch(searchTerm, (newValue) => {
    if (!newValue) {
        appList.value = apps;
        return;
    }

    const searchLower = newValue.toLowerCase();
    appList.value = apps.filter((app) => {
        return app.name.toLowerCase().includes(searchLower) || (app.desc && app.desc.toLowerCase().includes(searchLower));
    });
});

watch(sort, (newValue) => {
    appList.value = apps.sort((a, b) => {
        if (newValue === 'asc') return a.name.localeCompare(b.name);
        return b.name.localeCompare(a.name);
    });
});
</script>

<template>
    <Head title="Daftar Aplikasi BPS" />
    <AppLayout judul="Aplikasi BPS" subjudul="Ini Adalah Daftar Aplikasi BPS">
        <div class="flex items-end justify-between sm:items-center">
            <div class="flex flex-col gap-4 sm:flex-row">
                <Input v-model="searchTerm" placeholder="Cari Aplikasi..." class="h-9 w-40 lg:w-[250px]" />
            </div>

            <SortSelect v-model:sort="sort" />
        </div>
        <main class="mt-2 grid grid-cols-1 gap-4 lg:grid-cols-4">
            <AppCard v-for="(app, index) in appList" :key="index" :app="app" />
        </main>
    </AppLayout>
</template>
