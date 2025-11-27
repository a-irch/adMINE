<script setup lang="ts">
import { useInstance } from '@/composables/useInstance';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

    const router = useRouter();
    const { getInstance, deleteInstance, selectInstance } = useInstance();
    const instancesList = ref<any[]>([]);
    const currentInstance = ref<number | null>(null);

    const add = () => {
        router.push("/instance/create")
    }
    const fetchInstances = async () => {
        const data = await getInstance();
        if (data.list.length < 1) {
            router.push("/instance/create")
        }
        instancesList.value = data.list;
        currentInstance.value = data.current;
    }

    const instanceDelete = async (id: number) => {
        await deleteInstance(id);
        await fetchInstances();
    }
    const select = async (id: number) => {
        await selectInstance(id);
        router.push("/")
    }
    const finishInstall = async (id: number) => {
        router.push({
            name: 'progress-instance',
            state: { id }
        });
    }

    onMounted(async () => {
        await fetchInstances();
    })
</script>

<template>
    <UCard
        orientation="horizontal"
    >
        <template #header>
                <div class="flex justify-between">
                    <h1 class="text-3xl font-bold">Servers</h1>
                    <UButton 
                        color="neutral" 
                        class="w-fit lg:ms-auto"
                        @click="add"
                    >
                        Add Server
                    </UButton>
                </div>
        </template>
        <template #default>

            <div v-if="instancesList.length > 0">
                <InstanceList 
                    :current="currentInstance" 
                    :items="instancesList"
                    :delete-instance="instanceDelete"
                    :select-instance="select"
                    :finish-install="finishInstall"
                />
            </div>

            <!-- Skeleton -->
            <div v-else>
                <ul role="list" class="divide-y divide-default">
                    <li 
                        v-for="i in 5"
                        :key="i"
                        class="flex items-center justify-between gap-3 py-3 px-4 sm:px-6"
                    >
                    <div>
                        <USkeleton class="h-8 w-[150px] mb-2"/>
                        <USkeleton class="h-5 w-[200px]"/>
                    </div>
                    
                    <div class="flex gap-4">
                        <USkeleton class="h-10 w-[100px]"/>
                        <USkeleton class="h-10 w-[40px]"/>
                    </div>
                    </li>
                </ul>
            </div>

        </template>
    </UCard>
</template>