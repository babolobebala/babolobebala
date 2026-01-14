<script setup lang="ts">
import type { FieldProps } from './interface'
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import AutoFormLabel from './AutoFormLabel.vue'
import { beautifyObjectName, maybeBooleanishToBoolean } from './utils'
import { computed, ref } from 'vue'

const props = defineProps<FieldProps & {
  options?: any;
}>()


// Search state
const searchQuery = ref('')
const isOpen = ref(false)

// Ambil options dari slotProps nanti
const filteredOptions = (options: any[]) => computed(() =>
    options.filter(opt =>
        (opt.label ?? opt).toString().toLowerCase().includes(searchQuery.value.toLowerCase())
    )
)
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
            :disabled="maybeBooleanishToBoolean(config?.inputProps?.disabled) ?? disabled"
            v-bind="{ ...slotProps.componentField }"
            v-model:value="slotProps.componentField.modelValue"
            v-model:open="isOpen"
          >
            <SelectTrigger class="w-md">
              <SelectValue placeholder="Pilih..." />
            </SelectTrigger>

            <SelectContent side="bottom" position="popper" class="max-h-60 overflow-y-auto w-md">
              <div class="sticky top-0 z-10 bg-background p-2 border-b">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Cari opsi..."
                  class="border px-2 py-1 text-sm rounded w-full"
                  @keydown.stop
                />
              </div>

              <SelectItem
                v-for="option in filteredOptions(config?.options ?? []).value"
                :key="option.value ?? option"
                :value="option.value ?? option"
              >
                {{ option.label ?? beautifyObjectName(option) }}
              </SelectItem>
            </SelectContent>
          </Select>
        </slot>
      </FormControl>

      <FormDescription v-if="config?.description">{{ config.description }}</FormDescription>
      <FormMessage />
    </FormItem>
  </FormField>
</template>
