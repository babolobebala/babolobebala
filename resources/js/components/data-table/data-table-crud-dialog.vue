<script setup lang="ts">
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { usePage } from '@inertiajs/vue3';
import { Plus } from 'lucide-vue-next';
import { computed, ref, type Component } from 'vue';

defineOptions({ inheritAttrs: false });

interface Props {
    // Wajib
    formComponent: Component; // Komponen form (CRUDForm)
    row?: Record<string, any>; // data existing
    defaultRow: Record<string, any>; // defaultRow untuk modul

    // Sunnah Muakad
    triggerLabel?: string; // Nama Label nya apa
    triggerIcon?: Component; // Icon nya apa

    modalTitle?: string; // nama modalnya apa
    modalSub?: string; // nama sub nya apa

    renderRole?: {
        edit?: string[]; // opsional
        userAddition?: boolean; // opsional
        statusField?: string; // opsional
        disableEditIf?: string[]; // opsional
    };
}

const page = usePage<any>();
const props = defineProps<Props>();

// Cek role
const roleCanEdit = computed(() => {
    if (!props.renderRole?.edit?.length) return true; // kalau edit undefined → semua bisa
    return page.props.role.some((r: any) => props.renderRole?.edit?.includes(r));
});

// Status row sekarang (opsional)
const status = computed(() => {
    if (!props.renderRole?.statusField) return null;
    return props.row?.[props.renderRole.statusField] ?? null;
});

// Cek apakah user adalah pembuat (opsional)
const isUser = computed(() => {
    if (!props.renderRole?.userAddition) return false;
    return props.row?.created_by === page.props.user.username;
});

// Final permission: role menang > disableEditIf > userAddition
const canShowTrigger = computed(() => {
    if (roleCanEdit.value) return true;
    if (status.value && props.renderRole?.disableEditIf?.includes(status.value)) return false;
    return isUser.value;
});

const emit = defineEmits<{ (e: 'close'): void }>();
const isOpen = ref(false);

// fallback ke defaultRow kalau row kosong
const formrow = props.row ?? { ...props.defaultRow };
</script>

<template>
    <Dialog v-model:open="isOpen">
        <DialogTrigger as-child v-if="canShowTrigger">
            <Button size="sm" variant="default" :class="['h-8 cursor-pointer rounded', $attrs.class]">
                <component v-if="triggerIcon" :is="triggerIcon" />
                <Plus v-else />

                <span class="hidden md:block">{{ triggerLabel ? triggerLabel : 'Tambah' }}</span>
            </Button>
        </DialogTrigger>

        <DialogContent class="max-h-[80vh] overflow-auto">
            <DialogHeader>
                <DialogTitle> {{ modalTitle ? modalTitle : '' }}</DialogTitle>
                <DialogDescription> {{ modalSub ? modalSub : '' }} </DialogDescription>
            </DialogHeader>

            <component
                :is="formComponent"
                :row="formrow"
                @close="
                    () => {
                        isOpen = false;
                        emit('close');
                    }
                "
            />
        </DialogContent>
    </Dialog>
</template>
