const VITE_DEBUG = import.meta.env.VITE_DEBUG?.trim().toLowerCase();

export const env = {
    backendUrl: import.meta.env.VITE_BACKEND_URL,
    debug: VITE_DEBUG === "true",
    appVersion: import.meta.env.VITE_APP_VERSION
};

for (const [name, value] of Object.entries(env)) {
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
}
