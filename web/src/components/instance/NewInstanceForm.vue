<script setup lang="ts">
import { useInstance } from '@/composables/useInstance';
import type { VersionManifest } from '@admine/shared/types/mojang';
import type { FormSubmitEvent, RadioGroupItem } from '@nuxt/ui'
import { reactive, ref, watch, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import * as z from "zod"

    const router = useRouter();

    const schema = z.object({
        name : z.string()
                .min(1, "Name is required")
                .regex(/^[a-zA-Z0-9 ]+$/, 'Only letters, numbers and spaces are allowed'),
        folder : z.string(),
        version : z.string(),
        url : z.string(),
        releaseTime : z.string(),
        initRam : z.int(),
        maxRam : z.int()
    })

    export type Schema = z.output<typeof schema>

    const state = reactive<Partial<Schema>>({
        name : undefined, 
        folder : undefined, 
        version : undefined, 
        url : undefined, 
        releaseTime : undefined, 
        initRam : 1024, 
        maxRam : 2048
    })

    const { getVersions, addInstance } = useInstance();
    const versions = ref<VersionManifest | null>(null);
    const allowSnapshot = ref<boolean>(false)

    const folderEdited = ref(false);

    const formatToFolderName = (input: string) => {
        return input
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '_');
    };

    const versionsTypes : RadioGroupItem[] = [
        { label: 'Release', description: 'Stable versions (Recommended)', value: false },
        { label: 'Snapshot', description: 'Testing versions (Unstable)', value: true }
    ];

    const availableVersions = computed(() => {
        if (!versions.value) return [];
        
        const targetType = allowSnapshot.value ? 'snapshot' : 'release';
        return versions.value.versions.filter(v => v.type === targetType).map(v => v.id);
    });

    const onVersionSelect = (versionId: string) => {
        const selected = versions.value?.versions.find(v => v.id === versionId);

        if (selected) {
            state.version = selected.id;
            state.url = selected.url;
            state.releaseTime = selected.releaseTime;
        }
    };

    watch(() => state.name, (newVal) => {
        if (!newVal) return;
        const sanitized = newVal.replace(/[^a-zA-Z0-9 ]/g, '');

        if (newVal !== sanitized) {
            state.name = sanitized; 
            return; 
        }

        if (!folderEdited.value) {
            state.folder = formatToFolderName(sanitized);
        }
    });

    onMounted(async () => {
        versions.value = await getVersions();
    })

    const onSubmit = async (event: FormSubmitEvent<Schema>) => {
        const newId = await addInstance(event.data);
        if (newId) {
            router.push({
                name: 'progress-instance',
                state: { id: Number(newId) }
            });
        }
    }
</script>

<template>
    <div>
        <UForm :schema="schema" :state="state" class="space-y-6" @submit="onSubmit">
            
            <div class="flex flex-col md:flex-row gap-4 px-4">
                <UFormField label="Server Name" name="name" description="Name of the server on adMINE" required class="w-full">
                    <UInput v-model="state.name" placeholder="My Survival Server" icon="i-lucide-text" />
                </UFormField>
                
                <UFormField label="Folder Name" name="folder" description="Name of the folder on disk" class="w-full">
                    <UInput v-model="state.folder" placeholder="my_survival_server" icon="i-lucide-folder" />
                </UFormField>
            </div>

            <USeparator label="Version Selection" />

            <div class="flex flex-col items-center w-full">
                
                <div class="w-full max-w-md space-y-4">
                    
                    <URadioGroup 
                        orientation="horizontal" 
                        variant="table" 
                        v-model="allowSnapshot"
                        :items="versionsTypes" 
                        class="w-full"
                    />

                    <UFormField label="Server Version" name="version" required class="w-full">
                        <USelectMenu
                            v-model="state.version"
                            :items="availableVersions"
                            placeholder="Select a version..."
                            searchable
                            icon="i-lucide-box"
                            class="w-full"
                            @update:model-value="onVersionSelect"
                        >
                        </USelectMenu>
                    </UFormField>
                </div>
            </div>
            
            <USeparator label="Resources Allocation" />

            <div class="flex flex-col md:flex-row gap-4 px-4">
                <UFormField label="Initial RAM (MB)" name="initRam" required description="Minimum memory allocation" class="w-full">
                    <UInput v-model="state.initRam" type="number" icon="i-lucide-memory-stick" />
                </UFormField>
                
                <UFormField label="Maximum RAM (MB)" name="maxRam" required description="Maximum memory allocation" class="w-full">
                    <UInput v-model="state.maxRam" type="number" icon="i-lucide-memory-stick" />
                </UFormField>
            </div>

            <div class="flex justify-end pt-4 px-4">
                <UButton type="submit" size="lg" icon="i-lucide-save">
                    Create Server
                </UButton>
            </div>
        </UForm>
    </div>
</template>