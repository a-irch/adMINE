<script setup lang="ts">
    import { type PlayerList } from "@admine/shared/types/game";
    import PlayersMinimalLine from "./PlayersMinimalLine.vue";

    const { online, max, list } = defineProps<PlayerList>()
</script>

<template>
    <UCard>
        <template #header>
            <div class="flex justify-between text-2xl">
                <h2 class="bold">Players</h2>
                <p>{{ `${online} / ${max}` }}</p>
            </div>
        </template>
        <template #default>
            <PlayersMinimalLine 
                v-for="player in list"
                :key="player"
                :player-name="player"
            />
        </template>
    </UCard>
</template>