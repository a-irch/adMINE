<script setup lang="ts">
import { useGameControls } from '@/composables/useGameControls';

const { add } = defineProps<{ add : (toast: Partial<Toast>) => Toast }>();

    const { setTime } = useGameControls(add);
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