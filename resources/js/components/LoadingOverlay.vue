<script setup lang="ts">
// @ts-ignore
import { AtomSpinner } from 'epic-spinners';

defineProps<{ show: boolean }>();
</script>

<template>
    <transition name="fade">
        <div v-if="show" class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div class="flex flex-col items-center gap-3 rounded-xl bg-white/90 px-6 py-5 shadow-lg">
                <AtomSpinner :animation-duration="1500" :size="100" color="#0094DE" />
                <div class="text-lg text-slate-700">sabar ya,hehe...</div>
            </div>
        </div>
    </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 150ms ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
