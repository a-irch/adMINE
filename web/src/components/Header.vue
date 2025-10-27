<script setup lang="ts">
import { ref } from 'vue';
import { routes as routesLists } from '../routes';

  const routes = routesLists
    .filter(route => route.meta.showInMenu)
    .map(route => ({
      label : route.meta.label,
      to : route.path,
      icon : route.meta.icon
    }));
  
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
            <RouterLink to="/settings">
                <UAvatar src="https://github.com/a-irch.png" />
            </RouterLink>
        </template>
    </UHeader>
</template>