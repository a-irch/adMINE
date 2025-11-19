<script setup lang="ts">
    const username = localStorage.getItem("username");
</script>

<template>
    <UPageCard
        title="Change Password"
        description="If you loose your password please ask an administrator to reset it !"
        variant="naked"
        orientation="horizontal"
        class="mb-4"
    >   
    </UPageCard>
    <UPageCard variant="subtle">
        <ChangePasswordForm 
            v-if="username"
            :username="username"
        />
    </UPageCard>
</template>