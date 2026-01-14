<script lang="ts" setup>
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useConfigStore } from '@/stores/config';
import { Check } from 'lucide-vue-next';
import type { Color } from './utils/data';
defineProps<{
    allColors: Color[];
}>();

const { theme, radius, setRadius, setTheme } = useConfigStore();
</script>

<template>
    <div class="p-4">
        <div class="grid space-y-1">
            <h1 class="text-md text-foreground font-semibold">Pilih Tema</h1>
            <p class="text-muted-foreground text-xs">Silahkan Pilih Tema yang Sesuai Dengan Anda</p>
        </div>
        <div class="space-y-1.5 pt-6">
            <Label for="color" class="text-xs"> Tema </Label>
            <div class="grid grid-cols-2 gap-2 py-1.5">
                <Button
                    v-for="(color, index) in allColors"
                    :key="index"
                    variant="outline"
                    class="h-8 justify-start px-3"
                    :class="color === theme ? 'border-foreground border-2' : ''"
                    :disabled="color === 'comingsoon'"
                    @click="setTheme(color)"
                >
                    <span
                        class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        :style="{ backgroundColor: 'oklch(0.34 0.0937 248.81)' }"
                    >
                        <Check v-if="color === theme" class="h-3 w-3 text-white" />
                    </span>
                    <span class="ml-2 text-xs">
                        {{ color }}
                    </span>
                </Button>
            </div>
        </div>
        <!-- <div class="space-y-1.5 pt-6">
            <Label for="radius" class="text-xs"> Radius </Label>
            <div class="grid grid-cols-5 gap-2 py-1.5">
                <Button
                    v-for="(r, index) in RADII"
                    :key="index"
                    variant="outline"
                    class="h-8 justify-center px-3"
                    :class="r === radius ? 'border-foreground border-2' : ''"
                    @click="setRadius(r)"
                >
                    <span class="text-xs">
                        {{ r }}
                    </span>
                </Button>
            </div>
        </div> -->
    </div>
</template>
