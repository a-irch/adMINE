import type { ServerProperties } from "@admine/shared/types/config"
import { configAPI } from "@/services/api/configAPI"

export const useConfig = () : {
    fetchServerProperties : () => Promise<ServerProperties>
    updateServerProperties : (newConfig : ServerProperties) => Promise<String>
} => {

    const fetchServerProperties = async () : Promise<ServerProperties> => {
        try { 
            const response = await configAPI.getProperties();

            return response;
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const updateServerProperties = async (config : ServerProperties) : Promise<String> => {
        try { 
            const response = await configAPI.setProperties(config)
            return response;
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    return { 
        fetchServerProperties,
        updateServerProperties
    }
}