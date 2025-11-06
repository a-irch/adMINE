<script setup lang="ts">
import { useServerControls } from '@/composables/useServerControls';
import { useWebSocket } from '@/composables/useWebSocket';


    const toast = useToast();
    const { serverStatus } = useWebSocket();
    const { restartServer } = useServerControls(toast.add);

    const showSuccessToast = () : void => {
        if (serverStatus.value !== "online") {
            toast.add({
                title: 'Configuration saved !',
                description: 'New server configuration have been well saved',
                icon: 'i-lucide-circle-check',
                color: "success"
            })
        } else {
            toast.add({
                title: 'Configuration saved !',
                description: 'New server configuration have been well saved. Restart the server to apply changes',
                icon: 'i-lucide-circle-check',
                color: "info", 
                actions: [{
                    icon: 'i-lucide-refresh-cw',
                    label: 'Restart server',
                    color: 'neutral',
                    onClick: () => {
                        restartServer(1024, 2048);
                    }
                }]
            })
        }
    }
    const showErrorToast = () : void => {
        if (serverStatus.value !== "online") {
            toast.add({
                title: 'Error while saving changes',
                description: 'An error happend while saving new server configuration. No changes saved',
                icon: 'i-lucide-circle-x',
                color: "error"
            })
        }
    }
</script>

<template>
    <UCard class="mb-8">
        <template #header>
            <h1 class="text-4xl">Config</h1>
        </template>
        <template #default>
            <h2 class="text-2xl font-semibold mb-4 mt-2">adMINE Config</h2>
            <AdMINEConfigForm />
            <h2 class="text-2xl font-semibold mb-4 mt-2">Minecraft Server Config</h2>
            <ServerPropertiesForm :show-success-toast="showSuccessToast" :show-error-toast="showErrorToast"/>
        </template>
    </UCard>
</template>