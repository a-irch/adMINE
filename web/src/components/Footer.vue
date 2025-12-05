<script setup lang="ts">
import { config } from '../../project_config';

</script>
<template>
  <UFooter>
    <template #left>
      <p class="text-sm text-muted">
        adMINE v{{ config.VERSION }}
        <br />
        Built with Nuxt UI • © {{ new Date().getFullYear() }}
        <br />
        Licensed under
        <a
          href="https://github.com/a-irch/adMINE/blob/main/LICENSE"
          target="_blank"
          class="underline hover:text-primary"
        >
          MIT + Commons Clause
        </a>
        — non-commercial use only
      </p>
    </template>

    <template #right>
      <UButton
        to="https://github.com/a-irch/adMINE"
        target="_blank"
        icon="simple-icons:github"
        aria-label="GitHub"
        color="neutral"
        variant="ghost"
      />
    </template>
  </UFooter>
</template>
