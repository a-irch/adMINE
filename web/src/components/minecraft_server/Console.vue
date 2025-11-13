<script setup lang="ts">
    import { computed, nextTick, onMounted, ref, watch } from 'vue';
    import { useWebSocket } from '../../composables/useWebSocket';

    const { serverStatus, connected, consoleLogs, sendCommand } = useWebSocket();

    const commandInput = ref("");
    const logContainer = ref<HTMLElement | null>(null);

    const handleSendCommand = () => {
        if (!commandInput.value.trim()) return;
        sendCommand(commandInput.value);
        commandInput.value = '';
    }

    const disableInput = computed(() => serverStatus.value !== 'online');

    const scrollToBottom = () => {
        nextTick(() => {
            if(logContainer.value) {
                logContainer.value.scrollTop = logContainer.value.scrollHeight;
            }
        })
    }

    onMounted(() => {
        scrollToBottom();
    })

    watch(
        () => consoleLogs.value.length,
        () => {
            scrollToBottom();
        }
    );
</script>

<template>

    <UCard class="">
        <template #header>
            <div class="flex justify-between">
                <h1 class="text-4xl">Console</h1>
                <UBadge
                    :icon="connected ? 'i-lucide-circle-check' : 'i-lucide-circle-alert'"
                    size="lg"
                    :color="connected ? 'success' : 'error'"
                    variant="subtle"
                >
                    {{ connected ? 'Connected' : 'Disconnected' }}
                </UBadge>
            </div>
        </template>

        <template #default>
            <div ref="logContainer" class="h-[500px] overflow-y-auto p-4 text-sm">
                <pre
                    v-for="(log, index) in consoleLogs"
                    :key="index"
                    class="whitespace-pre-wrap break-all mb-1.5"
                >{{ log }}</pre>
            </div>
        </template>

        <template #footer>
            <form @submit.prevent="handleSendCommand" class="flex items-center">
                <UInput
                v-model="commandInput"
                placeholder="Entrez une commande..."
                variant="none"
                autocomplete="off"
                class="flex-grow"
                icon="i-heroicons-chevron-right-20-solid"
                :disabled="disableInput"
                />
                <UButton
                type="submit"
                label="Envoyer"
                class="ml-4 font-semibold"
                :disabled="disableInput"
                />
            </form>
        </template>
    </UCard>
    
</template>