import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    GOOGLE_CLIENT_SECRET: {},
    GOOGLE_CLIENT_ID: {},
    MONGODB_URI: {},
    BETTER_AUTH_URL: {},
})
