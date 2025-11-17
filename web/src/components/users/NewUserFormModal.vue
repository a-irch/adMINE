<script setup lang="ts">
import * as z from 'zod'
import { ROLES, ROLES_LIST } from '@admine/shared/types/user';
import { reactive, ref } from 'vue';
import type { FormSubmitEvent } from '@nuxt/ui';

    const { addUser } = defineProps<{
        addUser : (username: string, role : string) => void
    }>();

    const openModal = ref<boolean>(false)

    const schema = z.object({
        username : z.string("Username is required").min(3, 'Must be at least 3 characters'),
        role : z.string().default("operator")
    })

    type Schema = z.output<typeof schema>
    
    const state = reactive<Partial<Schema>>({
        username: undefined,
        role: ROLES.OPERATOR
    })

    const onSubmit = (event: FormSubmitEvent<Schema>) => {
        addUser(event.data.username, event.data.role)
        state.username = undefined
        state.role = ROLES.OPERATOR
        openModal.value = false
    }
</script>

<template>
    <UModal
        title="New User"
        v-model:open="openModal"
    >
        <UButton label="Add user" color="neutral" class="w-fit lg:ms-auto"/>

        <template #body>
            <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
                <UFormField label="Username" name="username">
                    <UInput placeholder="Enter username" v-model="state.username"/>
                </UFormField>

                <UFormField label="Role" name="role">
                    <USelect 
                        v-model="state.role"
                        :items="ROLES_LIST"
                        :ui="{ value: 'capitalize', item: 'capitalize' }"    
                    />
                </UFormField>
                
                <UButton type="submit">Add user</UButton>
            </UForm>
        </template>
    </UModal>
</template>