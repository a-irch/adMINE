<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col items-center justify-center p-4">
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
    </div>
</template>