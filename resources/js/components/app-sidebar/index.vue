<script lang="ts" setup>
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from '@/components/ui/sidebar';
import { useSidebar } from '@/composables/use-sidebar';
import { media } from '@/lib/page';
import { usePage } from '@inertiajs/vue3';
import NavFooter from './nav-footer.vue';
import NavGroup from './nav-group.vue';
import type { SidebarData } from './types';

let page = usePage();
let data = page.props;

const { navData } = useSidebar(page.props.role);
const sidebarData: SidebarData = {
    navMain: navData.value!,
};
</script>

<template>
    <Sidebar collapsible="icon" class="z-50">
        <SidebarHeader>
            <div class="mx-2 flex h-16 items-center gap-1 group-data-[state=collapsed]:hidden">
                <img :src="media + 'img/logo/logo.png'" alt="logo_saku" class="h-16 w-auto object-contain" />

                <img :src="media + 'img/logo/nama.png'" alt="nama" class="h-20 w-auto object-contain" />
            </div>

            <img :src="media + 'img/logo/logo.png'" alt="logo_icon" class="hidden h-8 group-data-[state=collapsed]:block" />
        </SidebarHeader>

        <SidebarContent>
            <NavGroup :nav-main="sidebarData.navMain" />
        </SidebarContent>

        <SidebarFooter>
            <NavFooter :data="data" />
        </SidebarFooter>

        <SidebarRail />
    </Sidebar>
</template>

<style></style>
