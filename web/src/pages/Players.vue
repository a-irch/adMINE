<script setup lang="ts">
import OpTable from '@/components/players/OpTable.vue';
import { useWebSocket } from '@/composables/useWebSocket';

    const items = [
        {
            label: 'Online',
            icon: 'i-lucide-joystick',
            slot: 'online'
        },
        {
            label: 'Operator',
            icon: 'i-lucide-user-star',
            slot: 'operator'
        },
        {
            label: 'Banned',
            icon: 'i-lucide-shield-x',
            slot: 'banned'
        },
        {
            label: 'Whitelist',
            icon: 'i-lucide-shield-check',
            slot: 'whitelist'
        }
    ];

    const { playerList } = useWebSocket();

    const toast = useToast();

</script>

<template>
    <UCard>
        <template #header>
            <div class="flex justify-between">
                <h1 class="text-4xl">
                    Players
                </h1>
                <h1 class="text-4xl">
                    {{ `${playerList.online} / ${playerList.max}` }}
                </h1>
            </div>
            
        </template>
        <template #default>
            <UTabs :items="items">
                <template #online>
                    <OnlineTable :add="toast.add" :player-list="playerList"/>
                </template>
                <template #operator>
                    <OpTable :add="toast.add" :connected="playerList.list"/>
                </template>
                <template #banned>
                    <h2 class="text-2xl font-bold mt-4">Banned Players</h2>
                    <BannedTable :add="toast.add" />

                    <USeparator class="p-6"/>

                    <h2 class="text-2xl font-bold">Banned IP</h2>
                    <BannedIpTable :add="toast.add" />
                </template>
            </UTabs>
        </template>
    </UCard>
    
</template>