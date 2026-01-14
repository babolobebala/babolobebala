<script setup lang="ts">
import AppSidebar from '@/components/app-sidebar/index.vue';
import Logout from '@/components/app-sidebar/logout.vue';
import CommandMenuPanel from '@/components/command-menu-panel/index.vue';
import ThemePopover from '@/components/custom-theming/theme-popover.vue';
import ToggleTheme from '@/components/toggle-theme.vue';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'; /* PartiallyEnd: #3632/scriptSetup.vue */
import { Toaster } from '@/components/ui/toast';
import { usePage } from '@inertiajs/vue3';

interface AppTitleData {
    judul: string;
    subjudul: string;
    logo?: string;
}

defineProps<AppTitleData>();

const page = usePage<any>();
// console.log('kiyomasa', page.props.role);
</script>

<template>
    <Toaster />

    <SidebarProvider :default-open="page.props.sidebarOpen">
        <AppSidebar />
        <SidebarInset>
            <header
                class="bg-background flex h-16 shrink-0 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
            >
                <div class="flex w-full items-center gap-1 px-4">
                    <SidebarTrigger class="-ml-1 cursor-pointer" />
                    <CommandMenuPanel />
                    <div class="min-w-0 grow" />
                    <ToggleTheme />
                    <ThemePopover />
                    <Logout :data="page.props.user" />
                </div>
            </header>
            <div class="flex flex-1 flex-col gap-4 p-4 pt-0">
                <div class="mt-2 flex items-center gap-3">
                    <img v-if="logo" :src="logo" alt="logo_section" class="h-20 w-auto object-contain" />
                    <div>
                        <h3 class="text-lg font-medium sm:text-xl md:text-2xl">{{ judul }}</h3>
                        <p class="text-muted-foreground text-xs sm:text-sm">{{ subjudul }}</p>
                    </div>
                </div>

                <slot />
            </div>
        </SidebarInset>
    </SidebarProvider>
</template>
