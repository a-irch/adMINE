<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { ServerPropertiesFields } from '@admine/shared/utils/properties'
import { useConfig } from '@/composables/useConfig'
import type { ServerProperties } from '@admine/shared/types/config';

const { showSuccessToast, showErrorToast } = defineProps<{
  showSuccessToast : () => void
  showErrorToast : () => void
}>()

const { fetchServerProperties, updateServerProperties } = useConfig();
const properties = ref<ServerProperties>();
const original = ref<ServerProperties>();

const hasChanges = computed(() => {
  if (!properties.value || !original.value) return false
  return JSON.stringify(properties.value) !== JSON.stringify(original.value)
})

const saveChanges = async () : Promise<void> => {
  if (!properties.value || !hasChanges.value) return;
  
  try {
    await updateServerProperties(properties.value)
    original.value = JSON.parse(JSON.stringify(properties.value))
    showSuccessToast();
  } catch (error) {
    showErrorToast();
    console.error('Erreur lors de la sauvegarde:', error)
  }
}

const resetChanges = (): void => {
  if (!original.value) return;
  properties.value = JSON.parse(JSON.stringify(original.value))
}

onMounted(async () => {
  const data = await fetchServerProperties()
  properties.value = JSON.parse(JSON.stringify(data))
  original.value = JSON.parse(JSON.stringify(data))
})
</script>

<template>
  <div>
    <div
      v-if="properties"
      v-for="field in ServerPropertiesFields"
      :key="field.key"
    >
      <div class="flex items-center align-middle justify-between px-6 py-1.5">
        <div>
          <label class="font-medium text-lg">{{ field.label }}</label>
          <p class="text-sm text-zinc-500">{{ field.description }}</p>
        </div>

        <div>
          <USwitch
            v-if="field.type === 'toggle'"
            v-model="properties[field.key] as boolean"
          />
          <USelect
            v-else-if="field.type === 'select'"
            v-model="properties[field.key] as string"
            :items="field.options"
          />
          <UInput
            v-else-if="field.type === 'text' || field.type === 'number'"
            v-model="properties[field.key] as string | number"
            :type="field.type === 'number' ? 'number' : 'text'"
            :placeholder="field.placeholder"
          />
          <UTextarea
            v-else-if="field.type === 'textarea'"
            v-model="properties[field.key] as string"
            :placeholder="field.placeholder"
          />
        </div>
      </div>
          <USeparator class="p-2"/>
    </div>
    <UAlert
      v-if="hasChanges"
      class="fixed bottom-0 left-0 right-0 z-50 bg-zinc-700 text-white py-3 px-6 flex items-center justify-between"
      title="You have pending changes"
      description="Save your modifications to apply them or reset to discard."
      orientation="horizontal"
      :actions="[
        {label: 'Reset', color: 'neutral', variant: 'ghost', onClick: resetChanges }, 
        {label: 'Save Changes', color: 'neutral', onClick: saveChanges }, 
      ]"
    />
  </div>
</template>