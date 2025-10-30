<script setup lang="ts">
import type { StorageDistribution } from '@admine/shared/types/server';
import { formatBytes } from '@admine/shared/utils/format';
import { Donut } from '@unovis/ts';
import { VisDonut, VisBulletLegend, VisSingleContainer, VisTooltip } from '@unovis/vue';
import { computed } from 'vue';

const props = defineProps<{
  storageDistribution?: StorageDistribution;
}>();

interface DataPoint {name : string, value: number}

const chartData = computed<DataPoint[]>(() => {
  const d = props.storageDistribution;
  if (!d) return [];

  const data = [
    { name: 'Libraries', value: d.libraries ?? 0 },
    { name: 'Logs', value: d.logs ?? 0 },
    { name: 'Versions', value: d.versions ?? 0 },
    { name: 'Configs', value: d.configs ?? 0 },
    { name: 'Server.jar', value: d.serverJar ?? 0 },
    ...(d.maps ?? []).map((m) => ({
      name: `Map: ${m.mapName}`,
      value: m.size ?? 0,
    })),
  ];

  return data.filter((d) => d.value > 0);
});

const legendItems = computed(() =>
  chartData.value.map((d) => ({ name: d.name })),
);

const totalFormatted = computed(() => {
  if (!props.storageDistribution) return { value: 0, units: 'Bytes' };
  return formatBytes(props.storageDistribution.total);
});

const triggers = {
    [Donut.selectors.segment]: (d: DataPoint) =>  {
        const formatted = formatBytes(d.value)
        return `${formatted.value} ${formatted.units}`
    }
  }
</script>

<template>
  <div v-if="storageDistribution">
    <div class="ml-6">
        <h2 class="text-2xl font-semibold">Storage Distribution</h2>
        <p class="text-lg ml-4 text-zinc-400">
        Total:
        <strong>{{ totalFormatted.value }}</strong> {{ totalFormatted.units }}
        </p>
    </div>

    <div class="flex flex-col items-center">
        <div class="flex justify-center items-center w-[150px] h-[150px]">
            <VisSingleContainer class="w-full h-full">
            <VisDonut
                :data="chartData"
                :value="(d: DataPoint) => d.value"
                :category="(d: DataPoint) => d.name"
            />
            <VisTooltip :triggers="triggers" />
            </VisSingleContainer>
        </div>

        <VisBulletLegend :items="legendItems" class="mt-2" />
    </div>
  </div>
</template>
