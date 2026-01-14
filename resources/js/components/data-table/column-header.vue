<script setup lang="ts" generic="T">
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { Column } from '@tanstack/vue-table';
import { ArrowDown, ArrowUp, ArrowUpDown, Check, Filter } from 'lucide-vue-next';
import { computed, onMounted, ref, watch } from 'vue';
import Badge from '../ui/badge/Badge.vue';
import { BadgeOption } from './types';

interface DataTableColumnHeaderProps {
    column: Column<T, any>;
    title: string;
    options?: BadgeOption[];
}

const props = defineProps<DataTableColumnHeaderProps>();

// ambil data unik dari table
// const facets = computed(() => props.column?.getFacetedUniqueValues());
const isFiltered = computed(() => selectedValues.value.size > 0);

// nilai filter aktif
const selectedValues = ref<Set<string>>(new Set());

// sinkronisasi dengan table setiap kali filter berubah
watch(
    () => props.column?.getFilterValue(),
    (newVal) => {
        if (!newVal) {
            selectedValues.value = new Set();
        } else {
            selectedValues.value = new Set(Array.isArray(newVal) ? newVal : []);
        }
    },
    { immediate: true },
);

// toggle per item
function toggleFilter(optionValue: string) {
    const isSelected = selectedValues.value.has(optionValue);
    if (isSelected) {
        selectedValues.value.delete(optionValue);
    } else {
        selectedValues.value.add(optionValue);
    }
    const filterValues = Array.from(selectedValues.value);
    props.column?.setFilterValue(filterValues.length ? filterValues : undefined);
}

// reset filter
function clearFilter() {
    selectedValues.value.clear();
    props.column?.setFilterValue(undefined);
}

// sorting
function handleClick() {
    const sorted = props.column.getIsSorted();
    if (sorted === 'asc') props.column.toggleSorting(true);
    else props.column.toggleSorting(false);
}

const facets = computed(() => {
    const rawFacets = props.column?.getFacetedUniqueValues();
    const map = new Map<string, number>();

    rawFacets?.forEach((count, key) => {
        // kalau key adalah array, hitung tiap item
        if (Array.isArray(key)) {
            key.forEach((k) => {
                map.set(k, (map.get(k) ?? 0) + count);
            });
        } else {
            map.set(key, count);
        }
    });

    return map;
});

onMounted(() => {
    // force clear filter saat awal supaya tidak auto centang
    props.column?.setFilterValue(undefined);

    if (window.innerWidth < 768) {
        if (props.column.getCanHide()) props.column.toggleVisibility(false);
    }
    if (!props.column.getCanPin()) {
        props.column.toggleVisibility(false);
    }
});
</script>

<script lang="ts">
export default {
    inheritAttrs: false,
};
</script>

<template>
    <!-- HEADER SORT -->
    <div
        v-if="column.getCanSort()"
        :class="cn('flex items-center', 'hover:bg-foreground/20 cursor-pointer', $attrs.class ?? '')"
        @click="handleClick()"
    >
        <span class="font-black">{{ title }}</span>
        <ArrowDown v-if="column.getIsSorted() === 'desc'" class="h-4 w-4 pl-0.5" :stroke-width="1" />
        <ArrowUp v-else-if="column.getIsSorted() === 'asc'" class="h-4 w-4 pl-0.5" :stroke-width="1" />
        <ArrowUpDown v-else class="h-4 w-4 pl-1" :stroke-width="0.5" />
    </div>

    <!-- FILTER -->
    <div v-else-if="options" :class="cn('flex items-center', 'hover:bg-foreground/20 cursor-pointer', $attrs.class ?? '')">
        <Popover>
            <PopoverTrigger as-child>
                <span class="font-black">{{ title }}</span>
                <Filter v-if="!isFiltered" class="text-muted-foreground h-4 w-4" :stroke-width="2" />
                <Filter v-else class="text-primary h-4 w-4" :stroke-width="2" fill="" />
            </PopoverTrigger>
            <PopoverContent class="w-52 p-0" align="start">
                <Command>
                    <CommandInput placeholder="Cari filter..." class="text-sm" />
                    <CommandList>
                        <!-- CLEAR FILTER BUTTON -->
                        <CommandGroup v-if="selectedValues.size > 0">
                            <!-- <CommandItem @select="clearFilter" value="__clear__">
                                <Trash2 class="text-destructive mr-2 h-3.5 w-3.5" />
                                Hapus Filter
                            </CommandItem> -->
                        </CommandGroup>

                        <!-- OPTIONS -->
                        <CommandGroup>
                            <CommandItem
                                v-for="option in options"
                                :key="option.value"
                                :value="option.value"
                                class="hover:bg-primary/40 cursor-pointer text-xs"
                                @select="() => toggleFilter(option.value)"
                            >
                                <div
                                    :class="
                                        cn(
                                            'border-primary mr-2 flex h-4 w-4 items-center justify-center rounded-sm border',
                                            selectedValues.has(option.value) ? 'bg-primary text-primary-foreground' : 'block',
                                        )
                                    "
                                >
                                    <Check :class="cn('h3 hidden w-3', selectedValues.has(option.value) ? 'block' : '')" />
                                </div>

                                <Badge :class="`rounded bg-${option.color} text-${option.color}-foreground max-w-28 truncate`">
                                    {{ option.label }}
                                </Badge>

                                <span v-if="facets?.get(option.value)" class="ml-auto">
                                    {{ facets.get(option.value) }}
                                </span>
                                <span v-else class="ml-auto">0</span>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    </div>

    <div v-else :class="$attrs.class">
        {{ title }}
    </div>
</template>
