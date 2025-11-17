<script setup lang="ts">
import { useRouter } from 'vue-router';
import { routes as routesLists } from '../routes';
import { useAuth } from '@/composables/useAuth';
import { computed } from 'vue';
import type { DropdownMenuItem } from '@nuxt/ui';
import { ROLES } from '@admine/shared/types/user';

    const { logout } = useAuth();
    const userIsAdmin = localStorage.getItem("userRole") === ROLES.ADMIN;

    const router = useRouter();
    const userMenuItems : DropdownMenuItem[] = [
        {
            label: 'Settings',
            icon: 'i-lucide-cog',
            to :'/settings',
            disabled: !userIsAdmin
        },
        {
            label: 'Logout',
            icon: 'i-lucide-log-out',
            color: 'error',
            onSelect: () => {
                logout();
                router.push('/auth');
            },
        },
    ];

    const routes = routesLists
        .filter(route => route.meta.showInMenu)
        .map(route => ({
            label : route.meta.label,
            to : route.path,
            icon : route.meta.icon
        }));
    
    const username = localStorage.getItem('username') || 'User'

    const initial = computed(() => username.charAt(0).toUpperCase())
</script>

<template>
    <UHeader class="mb-3">
        <template #title>
            <RouterLink to="/">
                adMINE
            </RouterLink>
        </template>

        <UNavigationMenu :items="routes" />

        <template #right>
            <UColorModeButton />
            <UDropdownMenu :items="userMenuItems" placement="bottom-end">
                <UButton
                    variant="ghost"
                    size="md"
                    class="!p-0 rounded-full"
                >
                    <UAvatar
                    :text="initial"
                    size="md"
                    />
                </UButton>
            </UDropdownMenu>
        </template>
    </UHeader>
</template>