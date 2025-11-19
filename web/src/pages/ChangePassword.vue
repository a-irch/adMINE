<script setup lang="ts">
import ChangePasswordForm from '@/components/users/ChangePasswordForm.vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const state = history.state as { username?: string; tempPassword?: string };

if (!state.username || !state.tempPassword) {
    router.push('/auth');
}

const username = state.username || '';
const oldPassword = state.tempPassword || '';
console.log(username, oldPassword)
</script>

<template>
    <div class="flex flex-col items-center justify-center h-screen p-4">
        <UPageCard class="w-full max-w-md">
            
            <div class="text-center py-4 px-2">
                <h1 class="text-3xl">Change password</h1>
                <p class="text-sm text-zinc-500">Your password is a temporary password, you must change it.</p>
            </div>

            <USeparator icon="i-lucide-rotate-ccw-key"/>

            <ChangePasswordForm 
                v-if="username && oldPassword" 
                :username="username" 
                :temp-password="oldPassword"
            />
        
        </UPageCard>
    </div>
</template>