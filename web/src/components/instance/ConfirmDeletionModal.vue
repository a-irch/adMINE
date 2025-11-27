<script setup lang="ts">
import { ref } from 'vue';

    const {name, id, deleteInstance} = defineProps<{name : string, id : number, deleteInstance : (id: number) => void}>()
    const open = ref<boolean>(false);
</script>

<template>
    <UModal
        v-model:open="open"
        title="Confirm delete"
        :ui="{ footer: 'justify-end' }"
    >
        <UButton 
                icon="i-lucide-trash-2" 
                size="md" 
                color="error" 
                variant="outline"
            />
        <template #body>
            <p>Are you sure you want to delete {{name}}?</p>
        </template>
        <template #footer>
                <UButton label="Cancel" color="neutral" variant="outline" @click="open = false" />
                <UButton label="Confirm !" color="error" @click="deleteInstance(id)" />
        </template>
    </UModal>
</template>