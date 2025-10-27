import type { ServerProperties } from "@admine/shared/types/config"
import { config } from "../../project_config"

const API_URL = config.API_URL

export const useConfig = () : {
    fetchServerProperties : () => Promise<ServerProperties>
    updateServerProperties : (newConfig : ServerProperties) => Promise<String>
} => {

    const fetchServerProperties = async () : Promise<ServerProperties> => {
        try { 
            const response = await fetch(API_URL + "/config/properties");

            if (!response.ok) { 
                throw new Error("Error while fetching server properties !")
            }

            return response.json();
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    const updateServerProperties = async (newConfig : ServerProperties) : Promise<String> => {
        try { 
            const response = await fetch(API_URL + "/config/properties", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newConfig)
            });

            if (!response.ok) { 
                throw new Error("Error while fetching server properties !")
            }

            return response.json();
        } catch (error : any) {
            throw new Error("Error while fetching server properties : " + error);
        }
    }

    return { 
        fetchServerProperties,
        updateServerProperties
    }
}