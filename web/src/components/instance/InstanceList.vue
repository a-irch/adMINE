 <script setup lang="ts">
    const { current, items } = defineProps<{
        current : number | null, 
        items : any[],
        selectInstance : (id: number) => void,
        deleteInstance : (id: number) => void,
        finishInstall : (id: number) => void
    }>();

    
</script>

<template>

     <ul role="list" class="divide-y divide-default">
        <li 
            v-for="item in items"
            :key="item.id"
            class="flex items-center justify-between gap-3 py-3 px-4 sm:px-6"
        >
        <div>
            <p class="font-bold text-xl" :class="current !== null && current == item.id ? `text-success` : ``">
                {{ item.name }}
            </p>
            <p class="text-sm text-zinc-500">
                version {{ item.version }}
            </p>
        </div>
        
        <div class="flex gap-4">
            <UButton 
                icon="i-lucide-play" 
                size="md" 
                color="success" 
                variant="outline" 
                v-if="(item.status === 'READY')"    
                @click="selectInstance(item.id)"
            />
            <UButton 
                size="md" 
                color="warning" 
                variant="outline" 
                v-else  
                @click="finishInstall(item.id)"
            >Finish installation</UButton>
            <UButton 
                icon="i-lucide-trash-2" 
                size="md" 
                color="error" 
                variant="outline" 
                @click="deleteInstance(item.id)"
            />
        </div>
        </li>
    </ul>
</template>