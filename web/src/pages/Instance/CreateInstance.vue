<script setup lang="ts">

</script>

<template>
    <UCard class="w-[50%]">
        <template #header>
            <h1 class="text-3xl"> Create new server</h1>
        </template>
        <template #default>
            <div class="px-4">
                <NewInstanceForm />
            </div>
        </template>
    </UCard>
</template>