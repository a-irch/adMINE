<script setup lang="ts">
import { useClipboard } from '@/composables/useClipboard';
import type { PasswordModalData } from '@admine/shared/types/user';
import { computed } from 'vue';

    const {openModal, modalDatas, closePasswordModal} = defineProps<{
        openModal : boolean,
        modalDatas : PasswordModalData
        closePasswordModal : () => void
    }>();

    defineShortcuts({
        escape: () => closePasswordModal()
    })

    const {copy, copied} = useClipboard();

    const modalHeader = computed<{title : string, description : string}>(() => {
        if (modalDatas.type === "reset") {
            return {
                title : `Password Reset Successful`,
                description : `The password has been successfully reset for ${modalDatas.user}. This temporary password is valid for the next login only. The user will change it on next login.`
            }
        } else {
            return {
                title : `User Created Successfully`,
                description : `${modalDatas.user} has been successfully added to the system. This is the temporary password for the first connection only. The user will change it on first login.`
            }
        }
    })

</script>

<template>
    <UModal 
        v-bind:open="openModal"
        :close="{ onClick : () => {closePasswordModal()} }"
        :title="modalHeader.title"
        :description="modalHeader.description"
    >
        <template #body>
            <div class="px-2">
                <UFormField 
                    description="User will be forced to change it after connection"
                />
                <UInput
                    v-model="modalDatas.password"
                    readonly
                    size="lg"
                    class="w-full mb-3"
                >
                    <template #trailing>
                        <UButton
                            :color="copied ? 'success' : 'neutral'"
                            variant="link"
                            size="sm"
                            :icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
                            aria-label="Copy to clipboard"
                            @click="copy(modalDatas.password)"
                        />
                    </template>
                </UInput>
            </div>
        </template>
    </UModal>
</template>