<script setup lang="ts">
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import AutoFormLabel from './AutoFormLabel.vue';
import type { FieldProps } from './interface';
import { beautifyObjectName, maybeBooleanishToBoolean } from './utils';
import Badge from '../badge/Badge.vue';
import { X, XCircle } from 'lucide-vue-next';
import { computed, ref } from 'vue';

const isOpen = ref(false);

const changeOpen = () => {
   isOpen.value =false;
};


const props = defineProps<
    FieldProps
>();

const optionsAddable = props.config?.addNewOptions ? true : false;
const optionsSearchable = props.config?.searchOptions ? true : false;

const optionsChangable = ref<string[]>(props.config?.options ?? []);
// console.log('kiyomasa ', props);

const removeItem = (value: string, field: any) => {
  // Filter out the clicked item
  const newValues = field.modelValue.filter((item: string) => item !== value)

  // Update the field value
  field.onChange(newValues)

  // Optional: Trigger log
//   console.log('Removed:', value, 'New values:', newValues)
}

const newOption = ref('');

const addNewOption = (field: any) => {
    const trimmed = newOption.value.trim();
    if (!trimmed || optionsChangable.value.includes(trimmed)) return;

    // Add to available options
    optionsChangable.value.push(trimmed);

    // Add to selected items
    const updated = [...(field.modelValue ?? []), trimmed];
    field.onChange(updated);

    newOption.value = '';
};

const searchQuery = ref('');

const filteredOptions = computed(() =>
  optionsChangable.value.filter((opt) =>
    opt.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
);


</script>

<template>
    <FormField v-slot="slotProps" :name="fieldName">
        <FormItem>
            <AutoFormLabel v-if="!config?.hideLabel" :required="required">
                {{ config?.label || beautifyObjectName(label ?? fieldName) }}
            </AutoFormLabel>
            <FormControl>
                <slot v-bind="slotProps">
                    <Select
                        multiple
                        :disabled="maybeBooleanishToBoolean(config?.inputProps?.disabled) ?? disabled"
                        v-bind="{ ...slotProps.componentField }"
                        v-model:open="isOpen"
                        @update:modelValue="changeOpen"
                    >
                        <!-- <SelectTrigger class="w-full"> Pilih {{ slotProps.componentField.name }}</SelectTrigger> -->
                        <SelectTrigger class="w-full"> Pilih </SelectTrigger>
                        <SelectContent side="bottom" position="popper" class="max-h-60 overflow-y-auto">

                        <div v-if="optionsAddable"
                        class="sticky top-0 z-10 bg-background p-2 border-b flex items-center gap-2">
                            <input
                            v-model="newOption"
                            @keydown.enter.prevent="addNewOption(slotProps.componentField)"
                            placeholder="Tambah Opsi Baru"
                            class="border px-2 py-1 text-sm rounded w-full"
                            @keydown.stop
                            />
                            <button
                            @click="addNewOption(slotProps.componentField)"
                            class="bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 text-xs px-2 py-1 border rounded cursor-pointer"
                            >
                            Tambah
                            </button>
                        </div>

                        <div v-if="optionsSearchable"
                        class="sticky top-0 z-10 bg-background p-2 border-b flex items-center gap-2">
                        <input
                            v-model="searchQuery"
                            type="text"
                            placeholder="Cari opsi..."
                            class="border px-2 py-1 text-sm rounded w-full"
                            @keydown.stop
                        />
                        </div>

                            <SelectItem v-for="option in filteredOptions" :key="option" :value="option" class="ml-1">
                                 {{  option }}
                            </SelectItem>
                        </SelectContent>

                        <div>
                            <Badge v-for="(item, index) in slotProps.componentField.modelValue" :key="index" class="mb-1 mr-1 rounded px-2 py-1 border-foreground/60 w-fit" variant="outline">
                                {{ item }}
                                <XCircle class="ml-1 cursor-pointer" color="red" :size="15" @click.stop="removeItem(item, slotProps.componentField)"/>
                            </Badge>
                        </div>


                    </Select>
                </slot>
            </FormControl>

            <FormDescription v-if="config?.description">
                {{ config.description }}
            </FormDescription>
            <FormMessage />
        </FormItem>
    </FormField>
</template>
