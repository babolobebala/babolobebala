<script setup lang="ts">
import { ref, watch } from "vue"
import type { FieldProps } from './interface'
import { Button } from '@/components/ui/button'
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Trash } from 'lucide-vue-next'
import AutoFormLabel from './AutoFormLabel.vue'
import { beautifyObjectName } from './utils'
import { useDropzone } from 'vue3-dropzone'
import Tooltip from "../tooltip/Tooltip.vue"
import TooltipTrigger from "../tooltip/TooltipTrigger.vue"
import TooltipProvider from "../tooltip/TooltipProvider.vue"
import TooltipContent from "../tooltip/TooltipContent.vue"

defineProps<FieldProps>()

const inputFile = ref<File>()
const previewUrl = ref<string>()

watch(inputFile, (file) => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value) // bersihin blob lama
  }
  previewUrl.value = file ? URL.createObjectURL(file) : undefined
})

const { getRootProps, getInputProps, isDragActive } = useDropzone({
  multiple: false,
})

function handleChange(ev: Event, onInput: (v: any) => void) {
  const file = (ev.target as HTMLInputElement).files?.[0]
  if (file) {
    inputFile.value = file
    onInput(file)
  }
}

function handleDrop(e: DragEvent, onInput: (v: any) => void) {
  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    const file = files[0]
    inputFile.value = file
    onInput(file)
  }
}
</script>

<template>
  <FormField v-slot="slotProps" :name="fieldName">
    <FormItem v-bind="$attrs">
      <AutoFormLabel v-if="!config?.hideLabel" :required="required">
        {{ config?.label || beautifyObjectName(label ?? fieldName) }}
      </AutoFormLabel>

      <FormControl>
        <slot v-bind="slotProps">
          <div
            v-if="!inputFile"
            v-bind="getRootProps()"
            @dragover.prevent
            @drop.prevent="handleDrop($event, slotProps.componentField.onInput)"
            class="flex flex-col items-center justify-center border-2 border-dashed rounded-md p-6 cursor-pointer transition-colors"
            :class="isDragActive ? 'border-primary bg-accent/50' : 'border-muted'"
          >
            <input
              v-bind="getInputProps()"
              :name="slotProps.componentField.name"
              :disabled="config?.inputProps?.disabled ?? disabled"
              @change="(ev) => handleChange(ev, slotProps.componentField.onInput)"
            />
            <p class="text-muted-foreground">
              Seret & lepas file di sini, atau klik untuk memilih
            </p>
          </div>

          <!-- Sudah ada file -->
          <div
            v-else
            class="flex w-full items-center justify-between rounded-md border bg-transparent py-2 px-3 text-sm shadow-sm"
          >
            <a
              v-if="previewUrl"
              :href="previewUrl"
              target="_blank"
              class="text-primary underline cursor-pointer"
            >
              {{ inputFile?.name }}
            </a>
        <TooltipProvider :delay-duration="10">
            <Tooltip>
                <TooltipTrigger as-child>
                <Button
                    :size="'icon'"
                    :variant="'ghost'"
                    class="h-[26px] w-[26px] cursor-pointer"
                    aria-label="Remove file"
                    type="button"
                    @click="() => {
                    inputFile = undefined
                    slotProps.componentField.onInput(undefined)
                    }"
                >
                    <Trash class="text-destructive" />
                </Button>
                </TooltipTrigger>
                <TooltipContent>
                <p>Hapus file</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
          </div>
        </slot>
      </FormControl>

      <FormDescription v-if="config?.description">
        {{ config.description }}
      </FormDescription>
      <FormMessage />
    </FormItem>
  </FormField>
</template>
