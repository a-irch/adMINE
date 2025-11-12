import type { ServerProperties } from "@admine/shared/types/config";
import { httpClient } from "./httpClient";

export const configAPI = {
    getProperties : () => httpClient('/config/properties', {method: "GET"}),
    setProperties : (config: ServerProperties) => httpClient('/config/properties', {method: "POST", body: JSON.stringify(config)})
}