<script setup lang="ts" generic="T">
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { Column } from '@tanstack/vue-table';
import { Check, FilterIcon, Trash2 } from 'lucide-vue-next';
import { computed } from 'vue';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import type { BadgeOption } from './types';

interface DataTableFacetedFilter {
    column?: Column<T, any>;
    title?: string;
    options: BadgeOption[];
}

const props = defineProps<DataTableFacetedFilter>();

const facets = computed(() => props.column?.getFacetedUniqueValues());
const selectedValues = computed(() => new Set(props.column?.getFilterValue() as string[]));
const filterFunction = (list: DataTableFacetedFilter['options'], term: string) => list.filter((i) => i.label.toLowerCase()?.includes(term));
</script>

<template>
    <TooltipProvider :delay-duration="10">
        <Tooltip>
            <Popover>
                <PopoverTrigger as-child>
                    <TooltipTrigger>
                        <Button variant="outline" size="sm" class="h-8 cursor-pointer rounded-xl">
                            <FilterIcon class="mr-1 h-4 w-4" />
                            <!-- {{ title }} -->
                            <!--   <template v-if="selectedValues.size > 0">
                                <Separator orientation="vertical" class="mx-2 h-4" />
                                <Badge variant="secondary" class="rounded-sm px-1 font-normal lg:hidden">
                                    {{ selectedValues.size }}
                                </Badge>
                                <div class="hidden space-x-1 lg:flex">
                                    <Badge v-if="selectedValues.size > 0" variant="secondary" class="rounded-sm px-1 text-[10px] font-normal">
                                        {{ selectedValues.size }} item
                                    </Badge>

                                    <template v-else>
                                        <Badge
                                            v-for="option in options.filter((option) => selectedValues.has(option.value))"
                                            :key="option.value"
                                            variant="secondary"
                                            class="rounded-sm px-1 font-normal"
                                        >
                                            {{ option.label }}
                                        </Badge>
                                    </template>
                                </div>
                            </template> -->
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Filter {{ title }}</p>
                    </TooltipContent>
                </PopoverTrigger>
                <PopoverContent class="h-[200px] w-[200px] p-0" align="start">
                    <Command :filter-function="filterFunction as unknown as any">
                        <CommandInput :placeholder="title" />
                        <CommandList>
                            <CommandEmpty>Tidak Ada hasil</CommandEmpty>

                            <template v-if="selectedValues.size > 0">
                                <CommandSeparator />
                                <CommandGroup>
                                    <CommandItem
                                        :value="{ label: 'Clear filters' }"
                                        class="justify-center text-center"
                                        @select="column?.setFilterValue(undefined)"
                                    >
                                        <span class="text-destructive">
                                            <Trash2 />
                                        </span>
                                        Hapus Filter
                                    </CommandItem>
                                </CommandGroup>
                            </template>

                            <CommandGroup>
                                <CommandItem
                                    v-for="option in options"
                                    :key="option.value"
                                    :value="option"
                                    @select="
                                        (e) => {
                                            const isSelected = selectedValues.has(option.value);
                                            if (isSelected) {
                                                selectedValues.delete(option.value);
                                            } else {
                                                selectedValues.add(option.value);
                                            }
                                            const filterValues = Array.from(selectedValues);
                                            column?.setFilterValue(filterValues.length ? filterValues : undefined);
                                        }
                                    "
                                >
                                    <div
                                        :class="
                                            cn(
                                                'border-primary mr-2 flex h-4 w-4 items-center justify-center rounded-sm border',
                                                selectedValues.has(option.value)
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'opacity-50 [&_svg]:invisible',
                                            )
                                        "
                                    >
                                        <Check :class="cn('h-4 w-4')" />
                                    </div>
                                    <component :is="option.icon" v-if="option.icon" class="text-muted-foreground mr-2 h-4 w-4" />
                                    <span>{{ option.label }}</span>
                                    <span v-if="facets?.get(option.value)" class="ml-auto flex h-4 w-4 items-center justify-center font-mono text-xs">
                                        {{ facets.get(option.value) }}
                                    </span>
                                </CommandItem>
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </Tooltip>
    </TooltipProvider>
</template>
