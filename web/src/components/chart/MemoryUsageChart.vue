<script setup lang="ts">
import type { MemoryHistory } from '@admine/shared/types/server';
import { formatBytes } from '@admine/shared/utils/format';
import { VisArea, VisAxis, VisLine, VisPlotline, VisXYContainer } from '@unovis/vue';

    const { history, maxRam } = defineProps<{ history: MemoryHistory[], maxRam: number}>();

    const xAccessor = (d: MemoryHistory): Date => new Date(d.date);
    const yAccessor = (d: MemoryHistory): number => d.memoryUsage;
</script>

<template>
    <div class="h-80 w-full">
        <h2 class="text-2xl font-semibold text-center">Memory Usage</h2>

        <VisXYContainer 
            :data="history"
            :y-domain="[0,maxRam*1.1]"    
        >

            <VisPlotline v-if="maxRam" :value="maxRam"/>

            <VisLine 
                color="#00d5be"
                :x="xAccessor" 
                :y="yAccessor" 
            />

            <VisArea 
                :x="xAccessor" 
                :y="yAccessor" 
                :y0="0"
                color="#00d5be"
                :opacity="0.1"
            />

            <VisAxis
                type='x'
                :tick-format="(timestamp: number) => new Date(timestamp).toLocaleTimeString()"
                :num-ticks="4"
                :gridLine="false"
                label="Time"
            />

            <VisAxis
                type='y'
                :tick-format="(bytes: number) => `${formatBytes(bytes).value} ${formatBytes(bytes).units}`"
                :num-ticks="5"
                :gridLine="false"
                label="RAM usage"
            />
        </VisXYContainer>
    </div>
</template>