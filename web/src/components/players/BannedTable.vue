<script setup lang="ts">
import { getPaginationRowModel } from '@tanstack/vue-table'
import { usePlayers } from '@/composables/usePlayers';
import type { BannedPlayer } from '@admine/shared/types/players';
import type { TableColumn } from '@nuxt/ui';
import { onMounted, ref, useTemplateRef } from 'vue';

    const {add} = defineProps<{add: (toast: Partial<Toast>) => Toast,}>();
    const bannedList = ref<BannedPlayer[]>([])
    const { fetchBanned, unban } = usePlayers(add);
    const table = useTemplateRef('table')

    const columns: TableColumn<BannedPlayer>[] = [
        {
            accessorKey: 'name',
            header: 'Player'
        },
        {
            accessorKey: 'source',
            header: 'Banned by'
        },
        {
            accessorKey: 'reason',
            header: 'Ban reason'
        },
        {
            accessorKey: 'created',
            header: 'Banned Since'
        },
        {
            accessorKey: 'expires',
            header: 'Banned Until'
        },
        {
            id: 'action'
        }
    ]
    const pagination = ref({
        pageIndex: 0,
        pageSize: 5
    })
    
    const handleUnban = async (player: string) => {
        await unban(player);
        await loadBanned();
    }

    const loadBanned = async () => {
        bannedList.value = await fetchBanned();
    }

    onMounted(async () => {
        await loadBanned();
    })
</script>

<template>
    <UTable
      ref="table" 
      v-model:pagination="pagination"
      :pagination-options="{
        getPaginationRowModel : getPaginationRowModel()
      }"
      :data="bannedList" 
      :columns="columns" 
      class="flex-1"
    >
        <template #name-cell="{ row }">
            <div class="flex gap-3 items-center">
                <img :src="`https://mineskin.eu/helm/${row.original.name}`" class="w-[32px]"/>
                <p>{{ row.original.name }}</p>
            </div>
        </template>
        <template #reason-cell="{ row }">
            <p class="w-[128px]">{{ row.original.reason || 'No reason specified' }}</p>
        </template>
        <template #created-cell="{ row }">
            <p>{{ new Date(row.original.created).toLocaleString() }}</p>
        </template>
        <template #action-cell="{ row }">
            <UButton color="neutral" variant="outline" @click="handleUnban(row.original.name)">Unban</UButton>
        </template>
    </UTable>
    <div class="flex justify-center border-t border-default pt-4">
      <UPagination
        :default-page="(table?.tableApi?.getState().pagination.pageIndex || 0) + 1"
        :items-per-page="table?.tableApi?.getState().pagination.pageSize"
        :total="table?.tableApi?.getFilteredRowModel().rows.length"
        @update:page="(p) => table?.tableApi?.setPageIndex(p - 1)"
      />
    </div>
</template>