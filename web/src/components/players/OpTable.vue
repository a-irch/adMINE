<script setup lang="ts">
import { usePlayers } from '@/composables/usePlayers';
import type { OpPlayer } from '@admine/shared/types/players';
import type { TableColumn } from '@nuxt/ui';
import { onMounted, ref } from 'vue';

    const { add, connected } = defineProps<{add: (toast: Partial<Toast>) => Toast,connected: string[]}>();
    const operatorList = ref<OpPlayer[]>([])
    const { fetchOps, deop } = usePlayers(add);

    const columns : TableColumn<OpPlayer>[] = [
        {
            accessorKey : "name", 
            header : "Player"
        },
        {
            accessorKey : "bypassesPlayerLimit",
            header : "Bypasses Player Limit"
        },
        {
            id: "action"
        }
    ]
    
    const isConnected = (playerName: string): boolean => {
        return connected.includes(playerName);
    }

    const handleDeop = async (player : string) => {
        await deop(player)
        await loadOps()
    }

    const loadOps = async () => {
        operatorList.value = await fetchOps();
    }

    onMounted(async () => {
        await loadOps();
    })
</script>

<template>
    <UTable :data="operatorList" :columns="columns" class="flex-1">
        <template #name-cell="{ row }">
            <div class="flex gap-3 items-center">
                <img 
                    :src="`https://mineskin.eu/helm/${row.original.name}`" 
                    class="w-[48px]"
                    :class="{ 'grayscale opacity-50': !isConnected(row.original.name) }" 
                />
                <p>{{ row.original.name }}</p>
            </div>
        </template>
        <template #action-cell="{ row }">
            <UButton color="neutral" variant="outline" @click="handleDeop(row.original.name)">Deop</UButton>
        </template>
    </UTable>
</template>