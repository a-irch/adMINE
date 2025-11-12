import { config } from "../../../project_config";

export const httpClient = async (endpoint: string, options: RequestInit = {}) => {
    console.log(`${config.API_URL}${endpoint}`)
    const response = await fetch(`${config.API_URL}${endpoint}`, {
        headers: {
        'Content-Type': 'application/json',
        ...options.headers,
        },
        /* credentials: 'include', */
        mode: 'cors',
        ...options,
    });

    if (!response.ok) {
        const msg = await response.text();
        throw new Error(`HTTP ${response.status} - ${msg}`);
    }

    return response.json();
};