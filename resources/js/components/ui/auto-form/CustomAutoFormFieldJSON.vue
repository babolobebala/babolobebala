<script setup lang="ts">
import { watch, ref } from 'vue'
import { useField } from 'vee-validate'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Trash2, Plus } from 'lucide-vue-next'
import { FieldProps } from './interface'
import AutoFormLabel from './AutoFormLabel.vue'

const props = defineProps<
    FieldProps
>();

const { value, errorMessage } = useField<Array<{ nama: string; link: string }>>(props.fieldName)

const items = ref(value.value || [{ nama: '', link: '' }])

watch(items, (newVal) => {
  value.value = newVal.filter(item => item.nama.trim() || item.link.trim())
}, { deep: true })

function addItem() {
  items.value.push({ nama: '', link: '' })
}

function removeItem(index: number) {
  items.value.splice(index, 1)
}
</script>

<template>
  <FormItem>


    <div class="text-sm font-medium gap-2">
      {{config?.label }}
    </div>

    <div v-for="(item, index) in items" :key="index" class="flex gap-2 mb-2">
      <Input
        v-model="item.nama"
        placeholder="nama"
        class="flex-1"
      />
      <Input
        v-model="item.link"
        placeholder="link"
        class="flex-1"
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        class="cursor-pointer"
        @click="removeItem(index)"
      >
        <Trash2 class="h-4 w-4" color="red"/>
      </Button>
    </div>

    <Button
      type="button"
      variant="outline"
      class="mt-2 cursor-pointer"
      @click="addItem"
    >
      <Plus class="h-4 w-4 mr-2" />
      Tambah Link
    </Button>

    <FormMessage v-if="errorMessage">
      {{ errorMessage }}
    </FormMessage>
  </FormItem>
</template>
