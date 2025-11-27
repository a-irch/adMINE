import type { Schema } from "@/components/instance/NewInstanceForm.vue"
import { instanceAPI } from "@/services/api/instanceAPI"
import type { VersionManifest } from "@admine/shared/types/mojang"

export const useInstance = () : {
    getCurrent : () => Promise<{ id : number, name : string, version : string, initRam : number, maxRam : number }>
    getInstance : () => Promise<any>
    getInstanceById : (id : number) => Promise<any>
    getVersions : () => Promise<VersionManifest>
    selectInstance : (id : number) => Promise<void>
    deleteInstance : (id : number) => Promise<void>
    addInstance : (datas : Schema) => Promise<number | boolean>
    acceptEULA : (id : number) => Promise<boolean>
} => {
    const getCurrent = async () => {
        const data = await instanceAPI.getCurrent();
        return data
    }
    const getInstance = async () => {
        const data = await instanceAPI.getInstance();
        return data
    }
    const getInstanceById = async (id : number) => {
        const data = await instanceAPI.getInstanceById(id);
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
    const addInstance = async (datas : Schema) : Promise<number> => {
        try {
            const response = await instanceAPI.addInstance(datas)
            return response.id
        } catch (error) {
            throw new Error("Failed to add a new instance")
        }       
    }
    const acceptEULA = async (id : number) : Promise<boolean> => {
        const response = await instanceAPI.acceptEULA(id);
        if (!response) {
            return true;
        }
        return false;;
    }
    return {
        getCurrent,
        getInstance,
        getInstanceById,
        getVersions,
        selectInstance, 
        deleteInstance,
        addInstance, 
        acceptEULA
    }
}