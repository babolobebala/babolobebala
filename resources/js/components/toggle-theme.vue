<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useConfigStore } from '@/stores/config';
import { Icon } from '@iconify/vue';
import { Check } from 'lucide-vue-next';

const { mode } = useConfigStore();
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger as-child>
            <Button variant="ghost" class="border-foreground/50 h-9 w-9 cursor-pointer rounded border">
                <Icon icon="radix-icons:sun" class="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                <Icon icon="radix-icons:moon" class="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                <span class="sr-only">Toggle theme</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem @click="mode = 'light'" class="cursor-pointer">
                Mode Terang
                <Check :class="mode === 'light' ? 'block' : 'hidden'" />
            </DropdownMenuItem>
            <DropdownMenuItem @click="mode = 'dark'" class="cursor-pointer" :disabled="true">
                Mode Gelap
                <Check :class="mode === 'dark' ? 'block' : 'hidden'" />
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
