<script setup lang="ts">
import LogoLight from '@/components/animated/logo-new.json';
import ThemePopover from '@/components/custom-theming/theme-popover.vue';
import ToggleTheme from '@/components/toggle-theme.vue';
import { Button } from '@/components/ui/button';
import { toast, ToastAction, Toaster } from '@/components/ui/toast';
import { media } from '@/lib/page';
import { Head, usePage } from '@inertiajs/vue3';
import { h } from 'vue';
import { Vue3Lottie } from 'vue3-lottie';

interface PageProps {
    flash?: string;
    [key: string]: any; // Add index signature to satisfy the constraint
}
let page = usePage<PageProps>();

let pesan = page.props.flash as string;

if (pesan) {
    toast({
        title: 'Error',
        description: pesan,
        variant: 'destructive',
        action: h(ToastAction, { altText: 'Tutup' }, 'Tutup'),
    });
}
</script>

<template>
    <Head title="Login" />
    <Toaster />

    <div class="flex h-screen justify-center">
        <div
            class="hidden bg-cover lg:block lg:w-2/3"
            :style="{
                backgroundImage: `url(${media}img/background.jpg`,
            }"
        >
            <div class="bg-opacity-40 flex h-full items-center bg-gray-900/60 px-20">
                <div>
                    <h2 class="text-4xl font-bold text-white">SAKU</h2>
                    <h2 class="text-xl font-extralight text-white italic">(Satu Aplikasi untuk Kinerja Unggul)</h2>

                    <p class="mt-5 font-medium text-gray-400">Platform Kolaborasi Internal bagi Pegawai BPS Kabupaten Sumbawa Barat</p>
                    <p class="font-extralight text-gray-400 italic">Sharing, Sinergi, Semuanya!</p>
                </div>
            </div>
        </div>

        <div class="mx-auto flex w-full max-w-md items-center px-6 lg:w-2/6">
            <div class="absolute top-1 right-1 flex gap-1">
                <ToggleTheme />
                <ThemePopover />
            </div>

            <div class="flex-1">
                <div class="text-center">
                    <Vue3Lottie :animationData="LogoLight" :height="200" :width="200" :loop="false" :speed="1" class="m-aut" />
                    <p class="text-gray-500 dark:text-gray-300">Silahkan login menggunakan SSO BPS</p>
                </div>

                <div class="mt-3">
                    <Button class="w-full transform rounded-md" as-child>
                        <a href="login_sso">
                            <img :src="media + 'img/bps.png'" class="h-6" />
                            SSO Pegawai BPS
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    </div>
</template>
