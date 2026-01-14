<script setup lang="ts">
import { CommandGroup, CommandItem } from '@/components/ui/command';
import { useSidebar } from '@/composables/use-sidebar';
import { router, usePage } from '@inertiajs/vue3';
import type { NavGroup, NavItem } from '../app-sidebar/types';
import CommandItemHasIcon from './command-item-has-icon.vue';
const emit = defineEmits<{
    (e: 'click'): void;
}>();
const paga = usePage<any>();
const { navData, otherPages } = useSidebar(paga.props.role);

function getFlatNavItems(navData: NavGroup[]): NavItem[] {
    const flatItems: NavItem[] = [];
    navData.forEach((group) => {
        group.items.forEach((item) => {
            if (item.items) {
                flatItems.push(...getFlatNavItems([item as unknown as NavGroup]));
            } else {
                flatItems.push(item);
            }
        });
    });
    return flatItems;
}

const commands = getFlatNavItems([...navData.value!, ...otherPages.value!]);

const page = usePage();
function commandItemClick(url: string) {
    emit('click');
    if (page.url !== url) {
        router.visit(url);
    }
}
</script>

<template>
    <CommandGroup heading="Pages">
        <CommandItem v-for="command in commands" :key="command.title" :value="command.title" asChild>
            <div @click="commandItemClick(command.url!)" class="cursor-pointer">
                <CommandItemHasIcon :name="command.title" :icon="command.icon" />
            </div>
        </CommandItem>
    </CommandGroup>
</template>

<style scoped></style>
