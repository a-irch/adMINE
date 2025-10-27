<script setup lang="ts">
import { useServerControls } from '@/composables/useServerControls';

    const { setTime } = useServerControls();
</script>

<template>
    <UCard>
        <template #header>
            <h2 class="text-2xl">Game Time</h2>
        </template>
        <template #default>
            <div class="flex gap-2">
                <UButton @click="setTime('day')">Day</UButton>
                <UButton @click="setTime('night')">Night</UButton>
                <UButton @click="setTime('midnight')">Midnight</UButton>
                <UButton @click="setTime('noon')">Noon </UButton>
            </div>

        </template>
    </UCard>
</template>