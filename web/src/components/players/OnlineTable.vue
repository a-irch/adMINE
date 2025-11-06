<script setup lang="ts">
import type { PlayerList } from '@admine/shared/types/game';
import type { TableColumn } from '@nuxt/ui';
import { computed } from 'vue';

    type PlayerRow = {
        name: string;
    };

    const { playerList } = defineProps<{ playerList : PlayerList}>();

    const tableData = computed(() => {
        return playerList.list.map(playerName => ({ name: playerName }));
    });

    const columns: TableColumn<PlayerRow>[] = [
    {
        accessorKey: 'name',
        header: 'Joueur'
    },
    {
        accessorKey: 'actions',
        header: 'Actions'
    }
];
</script>

<template>
    <UTable
        :data="tableData"
        :columns="columns"
        class="flex-1"
    >
        <template #name-cell="{ row }">
            <div class="flex gap-3 items-center">
                <img :src="`https://mineskin.eu/helm/${row.original.name}`" class="w-[48px]"/>
                <p>{{ row.original.name }}</p>
            </div>
        </template>

        <template #actions-cell="">
            <div>
                <UButton 
                    size="xs" 
                    variant="ghost" 
                >
                    Kick
                </UButton>

                <UButton 
                    size="xs" 
                    variant="ghost" 
                >
                    OP
                </UButton>
                
                <UButton 
                    size="xs" 
                    variant="ghost"
                >
                    Ban
                </UButton>
                
                <UButton 
                    size="xs" 
                    variant="ghost" 
                >
                    Ban-IP
                </UButton>
            </div>
        </template>
    </UTable>
</template>
