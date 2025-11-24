<script setup lang="ts">
    const { openModal, accept } = defineProps<{ openModal: boolean, accept : () => Promise<void> }>();
</script>

<template>
  <UModal
    v-bind:open="openModal"
    :dismissible="false"
    title="End User License Agreement"
    description="By using this server software, you agree to the Minecraft EULA."
  >
    <template #body>
      <UForm class="space-y-4" @submit="accept">
        <div class="flex items-center gap-2">
          <UCheckbox required />
          <p>
            By checking this box you indicate your agreement to
            <a 
              href="https://www.minecraft.net/en-us/eula" 
              class="underline"
            >
              Minecraft's EULA
            </a>
          </p>
        </div>

        <UButton type="submit">I accept</UButton>
      </UForm>
    </template>
  </UModal>
</template>
