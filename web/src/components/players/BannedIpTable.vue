<script setup lang="ts">
import { getPaginationRowModel } from '@tanstack/vue-table'
import { usePlayers } from '@/composables/usePlayers';
import type { BannedIp } from '@admine/shared/types/players';
import type { TableColumn } from '@nuxt/ui';
import { onMounted, ref, useTemplateRef } from 'vue';

    const {add} = defineProps<{add: (toast: Partial<Toast>) => Toast,}>();
    const bannedIpList = ref<BannedIp[]>([])
    const { fetchBannedIp, unbanIp } = usePlayers(add);
    const table = useTemplateRef('table')

    const columns: TableColumn<BannedIp>[] = [
        {
            accessorKey: 'ip',
            header: 'IP'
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
    
    const handleUnban = async (ip: string) => {
        await unbanIp(ip);
        await loadBanned();
    }

    const loadBanned = async () => {
        bannedIpList.value = await fetchBannedIp();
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
      :data="bannedIpList" 
      :columns="columns" 
      class="flex-1"
    >
        <template #name-cell="{ row }">
            <p class="text-lg font-bold">{{ row.original.ip }}</p>
        </template>
        <template #reason-cell="{ row }">
            <p class="w-[128px]">{{ row.original.reason || 'No reason specified' }}</p>
        </template>
        <template #created-cell="{ row }">
            <p>{{ new Date(row.original.created).toLocaleString() }}</p>
        </template>
        <template #action-cell="{ row }">
            <UButton color="neutral" variant="outline" @click="handleUnban(row.original.ip)">Unban</UButton>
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