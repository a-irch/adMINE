<script setup lang="ts">
import { usePlayers } from '@/composables/usePlayers';
import type { PlayerList } from '@admine/shared/types/game';
import type { TableColumn } from '@nuxt/ui';
import { computed } from 'vue';

    type PlayerRow = {
        name: string;
    };

    const { add, playerList } = defineProps<{add: (toast: Partial<Toast>) => Toast,playerList: PlayerList}>();

    const { op, kick, ban, banip } = usePlayers(add);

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

        <template #actions-cell="{ row }">
            <div>
                <UButton 
                    size="xs" 
                    variant="ghost" 
                    @click="kick(row.original.name.trim())"
                >
                    Kick
                </UButton>

                <UButton 
                    size="xs" 
                    variant="ghost" 
                    @click="op(row.original.name.trim())"
                >
                    OP
                </UButton>
                
                <UButton 
                    size="xs" 
                    variant="ghost"
                    @click="ban(row.original.name.trim())"
                >
                    Ban
                </UButton>
                
                <UButton 
                    size="xs" 
                    variant="ghost" 
                    @click="banip(row.original.name.trim())"
                >
                    Ban-IP
                </UButton>
            </div>
        </template>
    </UTable>
</template>
