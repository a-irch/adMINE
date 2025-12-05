interface Config {
    API_URL : string;
    VERSION : string;
}

export const config : Config = {
    API_URL : import.meta.env.VITE_API_URL || 'http://localhost:3000',
    VERSION : import.meta.env.VITE_APP_VERSION || "DEV"
};