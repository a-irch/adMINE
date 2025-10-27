<script setup lang="ts">
    import { computed, onMounted, ref } from "vue";
    import { useWebSocket } from '@/composables/useWebSocket'
    import StatusBadge from "../components/minecraft_server/StatusBadge.vue";
    import { config } from "../../project_config";
    import { useMapInfo } from "@/composables/useMapInfo";
    import { formatMinecraftTime } from "@admine/shared/utils/format";
    import type { BytesValue } from "@admine/shared/types/server";

    const { serverStatus, memoryUsage, cpuUsage, playerList, gameTime } = useWebSocket();
    const { fetchMapSize } = useMapInfo();

    const mapSize = ref<BytesValue>({value: 0, units: "Bytes"});

    onMounted(async () => {
        mapSize.value = await fetchMapSize();
    })

    const handleStart = () => {
        fetch(
            config.API_URL + "/server/start",
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        "init_memory": 1024,
                        "max_memory": 2048
                    }
                )
            })
            .then(response => response.json())
            .then(data => console.log('Success:', data))
            .catch(error => console.error('Error:', error));
    }

    const handleStop = () => {
        fetch(
            config.API_URL + "/server/stop",
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => response.json())
            .then(data => console.log('Success:', data))
            .catch(error => console.error('Error:', error));
    }

    const disableStop = computed(() => serverStatus.value !== "online")
    const disableStart = computed(() => serverStatus.value !== "offline")

    const formattedTime = computed(() => formatMinecraftTime(gameTime.value))
</script>

<template>
    <UCard>
        <template #header>
            <div class="flex justify-between">
                <h1 class="text-4xl">My Server</h1>
                <StatusBadge size="lg" :status="serverStatus"/>
            </div>
        </template>
        <template #default>
            <div class="flex justify-center items-center gap-x-3">
                <UButton :disabled="disableStart" @click="handleStart">Start</UButton>
                <UButton :disabled="true">Restart</UButton>
                <UButton :disabled="disableStop" @click="handleStop">Stop</UButton>
            </div>

            <div class="flex flex-col md:flex-row gap-4 w-full">
                <div class="w-full md:w-1/2">
                    <MemoryUsageChart :history="memoryUsage" :max-ram="1196000000"/>
                </div>
                <div class="w-full md:w-1/2">
                    <CPUUsageChart :history="cpuUsage" />
                </div>
            </div>
            

            <div>
                <p>map size : {{`${mapSize.value} ${mapSize.units}`}}</p>
                <p>{{ gameTime }}</p>
                <p>{{ `Day ${formattedTime.day} - ${formattedTime.hour.hours} : ${formattedTime.hour.minutes}` }}</p>
            </div>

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
