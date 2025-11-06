<script setup lang="ts">
import type { CPUHistory } from '@admine/shared/types/server';
import { VisArea, VisAxis, VisLine, VisPlotline, VisXYContainer } from '@unovis/vue';

    const { history } = defineProps<{ history: CPUHistory[]}>();

    const xAccessor = (d: CPUHistory): Date => new Date(d.date);
    const yAccessor = (d: CPUHistory): number => d.cpuUsage;
</script>

<template>
    <div class="h-80 w-full">
        <h2 class="text-2xl font-semibold text-center">CPU Usage</h2>

        <VisXYContainer 
            :data="history"
            :y-domain="[0,110]"    
        >

            <VisPlotline :value="100"/>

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
                :tick-format="(bytes: number) => `${bytes} %`"
                :num-ticks="5"
                :gridLine="false"
                label="CPU Usage"
            />
        </VisXYContainer>
    </div>
</template>