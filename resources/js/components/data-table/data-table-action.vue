<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { usePage } from '@inertiajs/vue3';
import { Ellipsis, PenBox, Trash2 } from 'lucide-vue-next';
import { computed, defineAsyncComponent, ref, shallowRef, type Component } from 'vue';

interface Props<T> {
    row: T;
    crudForm: () => Promise<Component>; // Form Untuk CRUD
    deleteDialogProps?: Record<string, any>; // Styling Hapus Dialog
    renderRole: {
        // edit-delete > disable > userAddition
        edit: string[]; // edit akan muncul terus JIKA dia role nya ini

        delete: string[]; // delete akan muncul terus JIKA dia role nya ini
        userAddition: boolean; // T|F. akan muncul JIKA dia user nya ini, kecuali disableIf

        statusField?: string; // Ini yang dipakai untuk disable blablabla (OPTIONAL, kalau gaada skip)
        disableDeleteIf?: string[]; // Ini rendering diatas userAddition (OPTIONAL, kalau gaada skip)
        disableEditIf?: string[]; // Ini rendering diatas userAdditiong (OPTIONAL, kalau gaada skip)
    };

    modalTitle?: string;
    modalSub?: string;
}

const page = usePage<any>();
const props = defineProps<Props<any>>();

// Cek apakah user adalah pembuat
const isUser = computed(() => props.row.created_by == page.props.user.username && props.renderRole.userAddition);

// Role-based permissions
const roleCanEdit = computed(() => (props.renderRole?.edit?.length ? props.renderRole.edit.some((role) => page.props.role.includes(role)) : false));
const roleCanDelete = computed(() =>
    props.renderRole?.delete?.length ? props.renderRole.delete.some((role) => page.props.role.includes(role)) : false,
);

// Status row sekarang (dinamis sesuai props, optional)
const status = computed(() => {
    if (!props.renderRole.statusField) return null;
    return props.row[props.renderRole.statusField] ?? null;
});

// Final permission edit
const canEdit = computed(() => {
    // 1. Role selalu menang
    if (roleCanEdit.value) return true;

    // 2. Kalau status termasuk disable → false
    if (status.value && props.renderRole.disableEditIf?.includes(status.value)) {
        return false;
    }

    // 3. Fallback ke userAddition
    return isUser.value;
});

// Final permission delete
const canDelete = computed(() => {
    // 1. Role selalu menang
    if (roleCanDelete.value) return true;

    // 2. Kalau status termasuk disable → false
    if (status.value && props.renderRole.disableDeleteIf?.includes(status.value)) {
        return false;
    }

    // 3. Fallback ke userAddition
    return isUser.value;
});

// Tampilkan dropdown hanya kalau ada minimal satu action
const canShow = computed(() => canEdit.value || canDelete.value);
const isOpen = ref(false);
const currentAction = ref<'edit' | 'delete' | null>(null);

const showComponent = shallowRef<Component | null>(null);

function handleSelect(command: 'edit' | 'delete') {
    currentAction.value = command;
    switch (command) {
        case 'edit':
            showComponent.value = defineAsync(props.crudForm);
            break;
        case 'delete':
            showComponent.value = defineAsync(() => import('@/components/data-table/data-table-delete-dialog.vue'));
            break;
    }
}

// wrapper biar defineAsync gampang dipakai
function defineAsync(loader: () => Promise<Component>) {
    return defineAsyncComponent({
        loader,
        loadingComponent: { template: '<div class="p-4">Loading...</div>' },
    });
}
</script>

<template>
    <Dialog v-model:open="isOpen">
        <DropdownMenu class="cursor-pointer">
            <DropdownMenuTrigger as-child v-if="canShow">
                <Button variant="ghost" class="data-[state=open]:bg-muted flex h-8 w-8 cursor-pointer p-0">
                    <Ellipsis class="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DialogTrigger as-child v-if="canEdit" class="cursor-pointer">
                    <DropdownMenuItem @click.stop="handleSelect('edit')"> <PenBox color="blue" /> Edit </DropdownMenuItem>
                </DialogTrigger>

                <DialogTrigger as-child v-if="canDelete" class="cursor-pointer">
                    <DropdownMenuItem @click.stop="handleSelect('delete')"> <Trash2 color="red" /> Hapus </DropdownMenuItem>
                </DialogTrigger>
            </DropdownMenuContent>
        </DropdownMenu>

        <DialogContent class="max-h-[80vh] overflow-auto">
            <DialogHeader v-if="currentAction == 'edit'">
                <DialogTitle> {{ modalTitle ? modalTitle : '' }}</DialogTitle>
                <DialogDescription> {{ modalSub ? modalSub : '' }} </DialogDescription>
            </DialogHeader>

            <component :is="showComponent" v-bind="props.deleteDialogProps" :row="row" @close="isOpen = false" />
        </DialogContent>
    </Dialog>
</template>
