<script setup lang="ts">
    import { computed, onMounted, ref } from "vue";
    import { useWebSocket } from '@/composables/useWebSocket'
    import StatusBadge from "../components/minecraft_server/StatusBadge.vue";
    /* import { formatMinecraftTime } from "@admine/shared/utils/format"; */
    import { useServerControls } from "@/composables/useServerControls";
    import { ROLES } from "@admine/shared/types/user";
    import { useInstance } from "@/composables/useInstance";

    const toast = useToast();

    const { serverStatus, statusChange, memoryUsage, cpuUsage, playerList, storageDistribution } = useWebSocket();
    const { getCurrent } = useInstance();
    const { startServer, stopServer, restartServer } = useServerControls(toast.add);

    const handleStart = () => { startServer() }
    const handleRestart = () => { restartServer() }
    const handleStop = () => { stopServer() }

    const instanceDetail = ref<{id: number, name : string, version : string, initRam : number, maxRam : number } | null>(null)

    const userIsAdmin = localStorage.getItem("userRole") === ROLES.ADMIN;
    
    const disableStop = computed(() => serverStatus.value !== "online")
    const disableStart = computed(() => serverStatus.value !== "offline")

    const upTime = computed(() => {
        console.log(serverStatus.value, statusChange.value)
        return `${serverStatus.value} since ${new Date(statusChange.value).toLocaleString()}`
    })

    /* const formattedTime = computed(() => formatMinecraftTime(gameTime.value)) */

    onMounted(async() => {
        const data = await getCurrent();
        instanceDetail.value = {
            id : data.id, 
            name : data.name,
            version : data.version,
            initRam : data.initRam, 
            maxRam : data.maxRam, 
        }
    })
</script>

<template>
    <UCard>
        <template #header>
            <div v-if="instanceDetail" class="flex items-center justify-between">
                <div>
                    <div class="flex items-end gap-3">
                        <h1 class="text-2xl font-bold">{{ instanceDetail?.name }}</h1>
                        <p class="text-zinc-500">{{ instanceDetail?.version }}</p>
                    </div>
                    <p class="text-sm text-zinc-400">{{ upTime }}</p>
                </div>
                <div class="flex items-end gap-3">
                    <StatusBadge size="xl" :status="serverStatus"/>
                    <UButton 
                        v-if="userIsAdmin"
                        trailing-icon="i-lucide-chevron-right" 
                        variant="ghost"
                        color="neutral"
                        to="/instance"
                        :disabled="serverStatus !== 'offline'"
                    >Change instance</UButton>
                </div>
            </div>
            <div v-else>
                <div class="flex items-center justify-between">
                    <div>
                        <div class="flex items-end gap-2.5 pb-1">
                            <USkeleton class="h-8 w-[200px]" />
                            <USkeleton class="h-5 w-[100px]" />
                        </div>
                            <USkeleton class="h-5 w-[310px]" />
                    </div>
                    <div class="flex items-end gap-3">
                        <USkeleton class="h-6 w-[130px]" />
                        <USkeleton class="h-6 w-[200px]" />
                    </div>
                </div>
            </div>
        </template>
        <template #default>
            <div>
                <div class="flex justify-center items-center gap-x-3">
                    <UButton :disabled="disableStart" @click="handleStart">Start</UButton>
                    <UButton :disabled="disableStop" @click="handleRestart">Restart</UButton>
                    <UButton :disabled="disableStop" @click="handleStop">Stop</UButton>
                </div>

                
                <div v-if="instanceDetail" class="m-4">
                    <div class="flex flex-col md:flex-row gap-4 w-full mb-3">
                        <div class="w-full md:w-1/2">
                            <MemoryUsageChart :history="memoryUsage" :max-ram="instanceDetail.maxRam * 1000000"/>
                        </div>
                        <div class="w-full md:w-1/2">
                            <CPUUsageChart :history="cpuUsage" />
                        </div>
                    </div>
                    <StorageDistributionChart :storage-distribution="storageDistribution" />
                </div>
                <div v-else class="m-4">
                    <div class="flex flex-col md:flex-row gap-4 w-full mb-3">
                        <div class="w-full md:w-1/2">
                            <h2 class="text-2xl font-semibold text-center">Memory Usage</h2>
                            <USkeleton class="h-70"/>
                        </div>
                        <div class="ml-6 w-full md:w-1/2">
                            <h2 class="text-2xl font-semibold text-center">CPU Usage</h2>
                            <USkeleton class="h-70"/>
                        </div>
                    </div>
                    <div>
                        <h2 class="text-2xl font-semibold">Storage Distribution</h2>
                        <USkeleton class="h-7 w-[200px] my-2"/>
                        <USkeleton class="h-35"/>
                    </div>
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
                        <TimeWidget :add="toast.add" :total-ticks="252050"/>
                    </div>
                    <div class="w-full md:w-1/3">
                        <WeatherWidget :add="toast.add"/>
                    </div>
                </div>
            </div>
        </template>
    </UCard>
</template>
