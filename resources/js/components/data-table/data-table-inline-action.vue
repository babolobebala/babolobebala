<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Command, CommandGroup, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from '@/components/ui/toast';
import { router, usePage } from '@inertiajs/vue3';
import { ChevronDownCircle } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { BadgeOption } from './types';

interface Props {
    id: any;
    field: any;
    item: any;
    options: BadgeOption[];
    routeName: string;
    renderRole?: string[];
}

const page = usePage<any>();
const props = defineProps<Props>();
const roleCanEdit = computed(() => !props.renderRole?.length || page.props.role.some((r: any) => props.renderRole?.includes(r)));

const isPopoverOpen = ref(false);
const isDialogOpen = ref(false);

const selectedAction = ref<string | null>(null);

function handleSelect(opt: string) {
    selectedAction.value = opt;
    isDialogOpen.value = true;
    isPopoverOpen.value = false; // tutup popover
}

const emits = defineEmits<{ (e: 'close'): void }>();

function handleConfirm() {
    const values = {
        id: props.id,
        [props.field]: selectedAction.value,
    };

    router.put(route(props.routeName), values, {
        onSuccess: () => {
            toast({
                title: 'Sukses',
                description: 'Item Berhasil Diubah',
                class: 'bg-success border-success text-success-foreground',
            });
        },
        onError: (errors) => {
            toast({
                title: 'Error',
                description: 'Item Gagal Diubah',
                variant: 'destructive',
            });
        },
        onFinish: () => {
            emits('close');
        },
    });

    isDialogOpen.value = false;
}
</script>

<template>
    <div class="flex items-center gap-1">
        <!-- badge status -->

        <Badge
            :class="
                props.options.find((o) => o.value === props.item)?.color
                    ? `bg-${props.options.find((o) => o.value === props.item)?.color} text-${props.options.find((o) => o.value === props.item)?.color}-foreground`
                    : ''
            "
        >
            {{ props.item }}
        </Badge>

        <!-- popover -->
        <Popover v-model:open="isPopoverOpen">
            <PopoverTrigger as-child v-if="roleCanEdit">
                <ChevronDownCircle class="text-primary h-4 w-4 cursor-pointer" />
            </PopoverTrigger>
            <PopoverContent class="w-32 p-0">
                <Command>
                    <CommandList>
                        <CommandGroup>
                            <CommandItem
                                v-for="opt in props.options"
                                :key="opt.value"
                                :value="opt.value"
                                class="hover:bg-accent hover:text-accent-foreground cursor-pointer"
                                @select="handleSelect(opt.value)"
                            >
                                <Badge :class="`bg-${opt.color} text-${opt.color}-foreground`"> {{ opt.label }} </Badge>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>

        <!-- modal konfirmasi -->
        <Dialog v-model:open="isDialogOpen">
            <DialogContent>
                <DialogTitle>Konfirmasi Aksi? </DialogTitle>
                <DialogDescription class="mt-2 font-medium"> Apakah Anda yakin ingin melakukan aksi ini? </DialogDescription>

                <DialogFooter>
                    <DialogClose as-child>
                        <Button variant="outline" class="cursor-pointer">Batal</Button>
                    </DialogClose>

                    <Button variant="default" class="cursor-pointer" @click="handleConfirm"> OK </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
</template>
