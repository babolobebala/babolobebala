<script setup lang="ts">
import type { FieldProps } from './interface'
import { Button } from '@/components/ui/button'
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Trash } from 'lucide-vue-next'
import { ref } from 'vue'
import AutoFormLabel from './AutoFormLabel.vue'
import { beautifyObjectName } from './utils'

defineProps<FieldProps>()

const inputFile = ref<File>()
async function parseFileAsString(file: File | undefined): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        resolve(reader.result as string)
      }
      reader.onerror = (err) => {
        reject(err)
      }
      reader.readAsDataURL(file)
    }
  })
}

function triggerFileInput(id: string) {
  const el = document.getElementById(id)
  if (el) el.click()
}

</script>

<template>
  <FormField v-slot="slotProps" :name="fieldName">
    <FormItem v-bind="$attrs">
      <AutoFormLabel v-if="!config?.hideLabel" :required="required">
        {{ config?.label || beautifyObjectName(label ?? fieldName) }}
      </AutoFormLabel>
      <!-- <FormControl>
        <slot v-bind="slotProps">
          <Input
            class="cursor-pointer"
            v-if="!inputFile"
            type="file"
            v-bind="{ ...config?.inputProps }"
            :disabled="config?.inputProps?.disabled ?? disabled"
            @change="(ev: Event) => {
            const file = (ev.target as HTMLInputElement).files?.[0]
            inputFile = file
            slotProps.componentField.onInput(file)
            }"
          />
          <div v-else class="flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent pl-3 pr-1 py-1 text-sm shadow-sm transition-colors">
            <p>{{ inputFile?.name }}</p>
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
          </div>
        </slot>
      </FormControl> -->

      <FormControl>
        <slot v-bind="slotProps">
            <div class="flex items-center gap-2">
            <Button
                type="button"
                variant="outline"
                class="cursor-pointer"
                @click="triggerFileInput(`file-input-${slotProps.componentField.name}`)"
            >
                Pilih File
            </Button>
            <Input
                :id="`file-input-${slotProps.componentField.name}`"
                class="cursor-pointer hidden"
                v-if="!inputFile"
                type="file"
                v-bind="{ ...config?.inputProps }"
                :disabled="config?.inputProps?.disabled ?? disabled"
                @change="(ev: Event) => {
                const file = (ev.target as HTMLInputElement).files?.[0]
                inputFile = file
                slotProps.componentField.onInput(file)
                }"
            />

            <div
                v-else
                class="border-input flex h-9 w-full items-center justify-between rounded-md border bg-transparent py-1 pr-1 pl-3 text-sm shadow-sm transition-colors"
            >
                <p>{{ inputFile?.name }}</p>
                <Button
                    :size="'icon'"
                    :variant="'ghost'"
                    class="h-[26px] w-[26px] cursor-pointer"
                    aria-label="Remove file"
                    type="button"
                    @click="
                        () => {
                            inputFile = undefined;
                            slotProps.componentField.onInput(undefined);
                        }
                    "
                >
                    <Trash class="text-destructive" />
                </Button>
            </div>

            <!-- Teks nama file -->
            <!-- <span v-if="inputFile">{{ inputFile?.name }}</span>
            <span v-else class="text-muted-foreground">Belum ada file dipilih</span> -->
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
