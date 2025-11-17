<script setup lang="ts">
import { ROLES_LIST, type User } from '@admine/shared/types/user'
import type { DropdownMenuItem } from '@nuxt/ui';

    const { users, deleteUser, resetPassword, updateUserRole } = defineProps<{
        users : User[], 
        deleteUser : (id: number) => void
        resetPassword : (id: number, username: string) => void
        updateUserRole : (username : string, role: string) => void
    }>();

    const getDropdownOptions = (userId: number, username : string): DropdownMenuItem[] => [
        {
            label: 'Reset password',
            icon: 'i-lucide-rectangle-ellipsis',
            onSelect : () => { resetPassword(userId, username) }
        },
        {
            label: 'Delete',
            color: 'error',
            icon: 'i-lucide-trash',
            onSelect: () => { deleteUser(userId) }
        }
    ]

    const getInitial = (username : string) => { return username.charAt(0).toUpperCase()}
</script>

<template>

     <ul role="list" class="divide-y divide-default">
        <li 
            v-for="user in users"
            :key="user.id"
            class="flex items-center justify-between gap-3 py-3 px-4 sm:px-6"
        >
        

        <div class="flex items-center gap-3 min-w-0">
            <UAvatar
            :text="getInitial(user.username)"
            size="md"
            />

            <div class="text-sm min-w-0">
            <p class="text-highlighted font-medium truncate">
                {{ user.username }}
            </p>
            </div>
        </div>

        <div class="flex items-center gap-3">
             <USelect
                :model-value="user.role"
                :items="ROLES_LIST"
                color="neutral"
                :ui="{ value: 'capitalize', item: 'capitalize' }"
                @update:model-value="(newRole) => updateUserRole(user.username, newRole)"
            />
            <UDropdownMenu :items="getDropdownOptions(user.id, user.username)" :content="{ align: 'center' }">
                <UButton
                    icon="i-lucide-ellipsis-vertical"
                    color="neutral"
                    variant="ghost"
                />
            </UDropdownMenu>
        </div>

        </li>
    </ul>
</template>