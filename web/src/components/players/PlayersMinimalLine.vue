<script setup lang="ts">
    const {playerName} = defineProps<{playerName : string}>();
</script>

<template>
    <div class="inline-flex items-center gap-3">
        <img :src="`https://mineskin.eu/helm/${playerName}`" class="w-[48px]"/>
        <p class="text-lg font-bold">{{ playerName }}</p>
    </div>
</template>