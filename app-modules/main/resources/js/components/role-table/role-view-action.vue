<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { Row } from '@tanstack/vue-table';
import { Ellipsis, PenBox, Trash2 } from 'lucide-vue-next';
import { computed, defineAsyncComponent, ref, shallowRef, type Component } from 'vue';
import { tableData } from './role-schema';

interface DataTableRowActionsProps {
    row: Row<tableData>;
}
const props = defineProps<DataTableRowActionsProps>();
const user = computed(() => props.row.original);
const isOpen = ref(false);

const showComponent = shallowRef<Component | null>(null);
const isEnable = props.row.original.role != '[superadmin]';

type TCommand = 'edit' | 'delete';
function handleSelect(command: TCommand) {
    switch (command) {
        case 'edit':
            showComponent.value = defineAsyncComponent(() => import('./role-crud.vue'));
            break;
        case 'delete':
            showComponent.value = defineAsyncComponent(() => import('./role-delete.vue'));
            break;
    }
}
</script>

<template>
    <Dialog v-model:open="isOpen">
        <DropdownMenu>
            <DropdownMenuTrigger as-child v-if="isEnable">
                <Button variant="ghost" class="data-[state=open]:bg-muted flex h-8 w-8 cursor-pointer p-0">
                    <Ellipsis class="h-4 w-4" />
                    <span class="sr-only">Open menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-max">
                <DialogTrigger as-child>
                    <DropdownMenuItem @click.stop="handleSelect('edit')" class="hover:cursor-pointer">
                        <PenBox color="blue" /> Kelola Role
                    </DropdownMenuItem>
                </DialogTrigger>

                <DialogTrigger as-child>
                    <DropdownMenuItem @click.stop="handleSelect('delete')" class="hover:cursor-pointer">
                        <Trash2 color="red" /> Hapus Role
                    </DropdownMenuItem>
                </DialogTrigger>
            </DropdownMenuContent>
        </DropdownMenu>

        <DialogContent>
            <component :is="showComponent" :user="user" @close="isOpen = false" />
        </DialogContent>
    </Dialog>
</template>
