<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { CardHeader, CardTitle } from '@/components/ui/card';
import Card from '@/components/ui/card/Card.vue';
import AppLayout from '@/layouts/AppLayout.vue';

import { media } from '@/lib/page';
import { UserData } from '@/types';
import { Head, usePage } from '@inertiajs/vue3';
import { Folder } from 'lucide-vue-next';

let page = usePage();
let yoo = page.props;
let data = page.props.user as UserData;
</script>

<template>
    <Head title="Beranda" />
    <AppLayout judul="Beranda" subjudul="Selamat Datang di Aplikasi SAKU (Satu Aplikasi untuk Kinerja Unggul)">
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-7">
            <Card class="col-span-1 rounded lg:col-span-4">
                <CardHeader>
                    <CardTitle>Jadwal PST Oktober 2025</CardTitle>
                </CardHeader>
                <img :src="media + 'img/jadwalpst/10.oktober.png'" class="p-4" />
            </Card>

            <Card class="col-span-1 rounded lg:col-span-3">
                <CardHeader>
                    <CardTitle> Monitoring Kegiatan</CardTitle>

                    <Button asChild variant="outline" class="mt-2 mb-2 w-full justify-start">
                        <a href="https://s.bps.go.id/monev5207_zi" target="_blank">
                            <Folder class="h-4 w-4" /> Monev Pelaksanaan Pembangunan ZI 2024/2025</a
                        >
                    </Button>

                    <Button asChild variant="outline" class="mb-2 w-full justify-start">
                        <a href="https://s.bps.go.id/5207_laporan_petugas_pst" target="_blank"> <Folder class="h-4 w-4" /> Laporan Petugas PST </a>
                    </Button>
                </CardHeader>
            </Card>
        </div>
    </AppLayout>
</template>
