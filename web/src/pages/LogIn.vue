<script setup lang="ts">
import { useAuth } from '@/composables/useAuth';
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import * as z from 'zod'

    const { login } = useAuth();
    const errors = ref<boolean>(false);
    const router = useRouter();

    const fields: AuthFormField[] = [
        { 
            label: 'Username', 
            type: 'text', 
            name: 'username', 
            placeholder: 'Enter your username',
            required: true 
        },
        { 
            label: 'Password', 
            type: 'password', 
            name: 'password',
            placeholder: 'Enter your password', 
            required: true 
        },
    ]


    const schema = z.object({
    username: z.string('Username is required'),
    password: z.string('Password is required')
    })

    type Schema = z.output<typeof schema>

    const onSubmit = async (payload: FormSubmitEvent<Schema>) => {
        errors.value = false;
        try {
            const response = await login(payload.data.username, payload.data.password);

            if (response === "PASSWORD_CHANGE_REQUIRED") {
                await router.push({ 
                    name: 'change-password', 
                    state: { 
                        username: payload.data.username,
                        tempPassword: payload.data.password 
                    } 
                });
                return;
            }

            router.push('/');
        } catch (error) {
            errors.value = true;
        }
    }
</script>

<template>
    <div class="flex flex-col items-center justify-center h-screen p-4">
        <UPageCard class="w-full max-w-md">
            <UAlert 
                v-if="errors" 
                color="error"
                variant="subtle"
                title="Login failed !"
                description="Username or password is incorrect. Please try again."
                icon="i-lucide-ban"
            />

            <UAuthForm
                :schema="schema"
                title="Login"
                description="Enter your credentials to access your account."
                icon="i-lucide-key-round"
                :fields="fields"
                @submit="onSubmit"
            />
        </UPageCard>
    </div>
</template>