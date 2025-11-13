<script setup lang="ts">
import { useGameControls } from '@/composables/useGameControls';

    const { add } = defineProps<{ add : (toast: Partial<Toast>) => Toast }>();

    const { setWeather } = useGameControls(add);
</script>

<template>
    <UCard>
        <template #header>
            <h2 class="text-2xl">Set weather</h2>
        </template>
        <template #default>
            <div class="flex gap-2">
                <UButton @click="setWeather('clear')">Clear</UButton>
                <UButton @click="setWeather('rain')">Rain</UButton>
                <UButton @click="setWeather('thunder')">Thunder</UButton>
            </div>
        </template>
    </UCard>
</template>