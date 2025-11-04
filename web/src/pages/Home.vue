<script setup lang="ts">
    import { computed } from "vue";
    import { useWebSocket } from '@/composables/useWebSocket'
    import StatusBadge from "../components/minecraft_server/StatusBadge.vue";
    import { formatMinecraftTime } from "@admine/shared/utils/format";
    import { useServerControls } from "@/composables/useServerControls";

    const toast = useToast();

    const { serverStatus, statusChange, memoryUsage, cpuUsage, playerList, gameTime, storageDistribution } = useWebSocket();
    const { startServer, stopServer } = useServerControls(toast.add);


    const handleStart = () => { startServer(1024, 2048) }

    const handleStop = () => { stopServer() }
    
    

    const disableStop = computed(() => serverStatus.value !== "online")
    const disableStart = computed(() => serverStatus.value !== "offline")

    const upTime = computed(() => {
        if (serverStatus.value === "online" || serverStatus.value === "stopping") 
            return `running since ${new Date(statusChange.value).toLocaleString()}`
        else if (serverStatus.value === "offline" || serverStatus.value == "starting") 
            return `stopped since ${new Date(statusChange.value).toLocaleString()}`
    })

    const formattedTime = computed(() => formatMinecraftTime(gameTime.value))
</script>

<template>
    <UCard>
        <template #header>
            <div class="flex justify-between">
                <div>
                    <h1 class="text-3xl font-bold">My Server</h1>
                    <p class="text-sm">{{ upTime }}</p>
                </div>
                <StatusBadge size="lg" :status="serverStatus"/>
            </div>
        </template>
        <template #default>
            <div class="flex justify-center items-center gap-x-3">
                <UButton :disabled="disableStart" @click="handleStart">Start</UButton>
                <UButton :disabled="true">Restart</UButton>
                <UButton :disabled="disableStop" @click="handleStop">Stop</UButton>
            </div>

            
            <div class="m-4">
                <div class="flex flex-col md:flex-row gap-4 w-full">
                    <div class="w-full md:w-1/2">
                        <MemoryUsageChart :history="memoryUsage" :max-ram="2048000000*1.4"/>
                    </div>
                    <div class="w-full md:w-1/2">
                        <CPUUsageChart :history="cpuUsage" />
                    </div>
                </div>
                <StorageDistributionChart :storage-distribution="storageDistribution" />
            </div>

            <!-- <div>
                <p>{{ gameTime }}</p>
                <p>{{ `Day ${formattedTime.day} - ${formattedTime.hour.hours} : ${formattedTime.hour.minutes}` }}</p>
            </div> -->

            <div class="flex flex-col md:flex-row gap-2">
                <div class="w-full md:w-1/3">
                    <PlayerWidget v-bind="playerList"/>
                </div>
                <div class="w-full md:w-1/3">
                    <TimeWidget :total-ticks="252050"/>
                </div>
                <div class="w-full md:w-1/3">
                    <WeatherWidget />
                </div>
            </div>
            

        </template>
    </UCard>
</template>
