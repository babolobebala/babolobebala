<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePage } from '@inertiajs/vue3';
import type { Row } from '@tanstack/vue-table';
import { Ellipsis, PenBox, Trash2 } from 'lucide-vue-next';
import { computed, defineAsyncComponent, ref, shallowRef, type Component } from 'vue';
import { tableData } from './cloud-schema';

const page = usePage<any>();
const sakuUser = page.props.user;

interface DataTableRowActionsProps {
    row: Row<tableData>;
}
const props = defineProps<DataTableRowActionsProps>();
const user = computed(() => props.row.original);
const isOpen = ref(false);

const isEnable =
    props.row.original.created_by == sakuUser.username ||
    sakuUser.roles.some((role: { name: string }) => ['Admin Cloud', '[superadmin]'].includes(role.name));

const showComponent = shallowRef<Component | null>(null);
type TCommand = 'edit' | 'delete';
function handleSelect(command: TCommand) {
    switch (command) {
        case 'edit':
            showComponent.value = defineAsyncComponent(() => import('./cloud-crud.vue'));
            break;
        case 'delete':
            showComponent.value = defineAsyncComponent(() => import('./cloud-delete.vue'));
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
                        <PenBox color="blue" /> Edit
                    </DropdownMenuItem>
                </DialogTrigger>

                <DialogTrigger as-child>
                    <DropdownMenuItem @click.stop="handleSelect('delete')" class="hover:cursor-pointer">
                        <Trash2 color="red" /> Hapus
                    </DropdownMenuItem>
                </DialogTrigger>
            </DropdownMenuContent>
        </DropdownMenu>

        <DialogContent>
            <component :is="showComponent" :user="user" @close="isOpen = false" />
        </DialogContent>
    </Dialog>
</template>
