import type { Schema } from "@/components/instance/NewInstanceForm.vue"
import { instanceAPI } from "@/services/api/instanceAPI"
import type { VersionManifest } from "@admine/shared/types/mojang"

export const useInstance = () : {
    getInstance : () => Promise<any>
    getVersions : () => Promise<VersionManifest>
    selectInstance : (id : number) => Promise<void>
    deleteInstance : (id : number) => Promise<void>
    addInstance : (datas : Schema) => Promise<boolean>
} => {
    const getInstance = async () => {
        const data = await instanceAPI.getInstance();
        return data
    }
    const getVersions = async () : Promise<VersionManifest> => {
        const data = await instanceAPI.getVersions() as VersionManifest
        return data
    }
    const selectInstance = async (id : number) : Promise<void> => {
        const data = await instanceAPI.setInstance(id);
        return data;
    }
    const deleteInstance = async (id : number) : Promise<void> => {
        const data = await instanceAPI.deleteInstance(id, true);
        return data;
    }
    const addInstance = async (datas : Schema) : Promise<boolean> => {
        const response = await instanceAPI.addInstance(datas)
        if (!response) {
            return true;
        }
        return false;
    }

    return {
        getInstance,
        getVersions,
        selectInstance, 
        deleteInstance,
        addInstance
    }
}