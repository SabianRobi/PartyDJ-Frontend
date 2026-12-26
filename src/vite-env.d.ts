/// <reference types="vite/client" />

// Does not work with type
// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
interface ImportMetaEnv {
    readonly VITE_BACKEND_URL: string
    readonly VITE_DEBUG: string
    readonly VITE_APP_VERSION: string
}

type ImportMeta = {
    readonly env: ImportMetaEnv
}
