<script setup lang="ts">
import { useInstance } from '@/composables/useInstance';
import { useWebSocket } from '@/composables/useWebSocket';
import type { StepperItem } from '@nuxt/ui';
import { item } from '@unovis/ts/components/bullet-legend/style';
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

    const router = useRouter();
    const { acceptEULA, getInstanceById, selectInstance } = useInstance();
    const { installationStatus } = useWebSocket();

    const instanceId = history.state.id as number;
    const currentStatus = ref<string>('DOWNLOADING');

    const items : StepperItem[] = [
        {
            title: "Download",
            description : "Downloading server image on Mojang's servers",
            icon :"i-lucide-hard-drive-download"
        },
        {
            title: "Installing",
            description : "Generating configuration files for your server",
            icon :"i-lucide-file-sliders"
        },
        {
            title: "EULA",
            description : "Waiting for EULA validation",
            icon :"i-lucide-handshake"
        },
        {
            title: "Ready",
            description : "Custom config have been well applied and server is now ready !",
            icon :"i-lucide-monitor-play"
        }
    ];

    const stepperItems = computed(() => {
        return items.map((item, index) => {
            if (index === currentStep.value && currentStatus.value !== 'READY' && currentStatus.value !== 'ERROR') {
                return {
                    ...item,
                    icon: 'svg-spinners:tadpole' 
                }
            }
            if (index < currentStep.value) {
                return { ...item, icon: 'i-lucide-check' }
            }

            return item;
        });
    });

    const statusMap: Record<string, number> = {
        'DOWNLOADING': 0,
        'INSTALLING': 1,
        'NEEDS_EULA': 2,
        'READY': 3,
        'ERROR': -1
    };

    const currentStep = computed({
        get: () => statusMap[currentStatus.value] ?? 0,
        set: () => {} // Read-only via computed
    });

    const showEULA = computed(() => currentStatus.value === 'NEEDS_EULA');

    const fetchInitialStatus = async () => {
        const data = await getInstanceById(instanceId);
        if (data || data.status !== "READY") {
            currentStatus.value = data.status;
        } else {
            router.push('/instance');
        }
    };

    const accept = async () => {
        await acceptEULA(instanceId);
        currentStatus.value = 'READY';
    };

    const setInstance = async () => {
        await selectInstance(instanceId);
        router.push("/")
    }

    watch(installationStatus, (newPayload) => {
        if (newPayload && newPayload.id === instanceId) {
            currentStatus.value = newPayload.status;
        }
    });

    onMounted(() => {
        fetchInitialStatus();
        console.log(instanceId);
    });
</script>

<template>
    <div class="flex flex-col items-center justify-center p-4">
        <div class="w-[60%]">
            <UStepper 
                v-model="currentStep"
                orientation="vertical"
                :items="stepperItems"
                size="lg"
                class="w-full" 
            />
            <EULAModal :open-modal="showEULA" :accept="accept"/>
            <div
                v-if="currentStatus === `READY`"
                class="flex gap-2.5 justify-center p-4"
            >
                <UButton size="lg" @click="setInstance()">Use this server</UButton>
                <UButton size="lg" to="/instance">Go to servers list</UButton>
            </div>
        </div>
    </div>
</template>