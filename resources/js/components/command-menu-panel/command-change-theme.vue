<script setup lang="ts">
import { CommandGroup, CommandItem } from '@/components/ui/command';
import { useColorMode } from '@vueuse/core';
import { Moon, Sun, SunMoon } from 'lucide-vue-next';
import CommandItemHasIcon from './command-item-has-icon.vue';

defineEmits<{
    (e: 'click'): void;
}>();

const mode = useColorMode();
</script>

<template>
    <CommandGroup heading="Theme">
        <CommandItem value="light" asChild>
            <div
                @click="
                    mode = 'light';
                    $emit('click');
                "
                class="cursor-pointer"
            >
                <CommandItemHasIcon name="Light" :icon="Sun" />
            </div>
        </CommandItem>

        <CommandItem value="dark" asChild>
            <div
                @click="
                    mode = 'dark';
                    $emit('click');
                "
                class="cursor-pointer"
            >
                <CommandItemHasIcon name="Dark" :icon="Moon" />
            </div>
        </CommandItem>

        <CommandItem value="system" asChild>
            <div
                @click="
                    mode = 'auto';
                    $emit('click');
                "
                class="cursor-pointer"
            >
                <CommandItemHasIcon name="System" :icon="SunMoon" />
            </div>
        </CommandItem>
    </CommandGroup>
</template>

<style scoped></style>
