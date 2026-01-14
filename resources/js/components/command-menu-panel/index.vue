<script setup lang="ts">
import { CommandDialog, CommandEmpty, CommandInput, CommandList, CommandSeparator } from '@/components/ui/command';
import { useMagicKeys } from '@vueuse/core';
import { Search } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import CommandChangeTheme from './command-change-theme.vue';
import CommandToPage from './command-to-page.vue';

const open = ref(false);

const { Meta_K, Ctrl_K } = useMagicKeys({
    passive: false,
    onEventFired(e) {
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) e.preventDefault();
    },
});

watch([Meta_K, Ctrl_K], (v) => {
    if (v[0] || v[1]) handleOpenChange();
});

function handleOpenChange() {
    open.value = !open.value;
}

const firstKey = computed(() => (navigator?.userAgent.includes('Mac OS') ? '⌘' : 'Ctrl'));
</script>

<template>
    <div class="theme-stone dark:dark">
        <div
            class="border-muted bg-muted text-muted-foreground flex min-w-[220px] cursor-pointer items-center justify-between rounded border px-4 py-2 text-sm"
            @click="handleOpenChange"
        >
            <div class="flex items-center gap-2">
                <Search class="h-4 w-4" />
                <span class="text-xs font-semibold">Cari Menu</span>
            </div>
            <kbd
                class="bg-primary/5 text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10px] font-medium opacity-100 select-none"
            >
                <span class="text-xs">{{ firstKey }}</span
                >K
            </kbd>
        </div>

        <CommandDialog v-model:open="open">
            <CommandInput placeholder="Cari Halaman..." />
            <CommandList>
                <CommandEmpty> Tidak Ada Hasil </CommandEmpty>

                <CommandToPage @click="handleOpenChange" />
                <CommandSeparator />
                <CommandChangeTheme @click="handleOpenChange" />
            </CommandList>
        </CommandDialog>
    </div>
</template>
