<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue';

import Badge from '@/components/ui/badge/Badge.vue';
import Card from '@/components/ui/card/Card.vue';
import { media } from '@/lib/page';
import { UserData } from '@/types';
import { Head, usePage } from '@inertiajs/vue3';

let page = usePage();
let yoo = page.props;
let data = page.props.user as UserData;
</script>

<template>
    <Head title="Beranda" />
    <AppLayout judul="Beranda" subjudul="Selamat Datang di Aplikasi SAKU (Satu Aplikasi untuk Kinerja Unggul)">
        <div class="grid grid-cols-1 gap-4 lg:grid-cols-7">
            <Card class="col-span-1 rounded lg:col-span-3">
                <div class="max-w m-0 p-0">
                    <div class="bg-sidebar h-32 overflow-hidden rounded-t"></div>
                    <div class="relative mx-auto -mt-16 h-32 w-32 overflow-hidden rounded-full border-4">
                        <img :src="data.url_foto" alt="Foto Profil" />
                    </div>
                    <div class="mt-2 text-center">
                        <h2 class="font-semibold">{{ data.nama }}</h2>
                        <p class="">{{ data.email }}</p>
                    </div>
                    <div class="flex flex-col justify-center pb-5">
                        <div class="mx-auto font-medium">Role :</div>
                        <div class="mx-auto">
                            <Badge variant="default" class="mx-1 capitalize" v-for="(role, index) in yoo.role" :key="index">
                                {{ role }}
                            </Badge>
                        </div>
                    </div>
                </div>
            </Card>

            <div class="col-span-1 rounded lg:col-span-4">
                <img :src="media + 'img/pst.png'" />
            </div>
        </div>
    </AppLayout>
</template>
