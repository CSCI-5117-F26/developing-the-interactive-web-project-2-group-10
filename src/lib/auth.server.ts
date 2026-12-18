import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '$app/env/private';

export const auth = betterAuth({
  baseURL: BETTER_AUTH_URL,

  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  },

  socialProviders: {
    google: { 
        clientId: GOOGLE_CLIENT_ID as string, 
        clientSecret: GOOGLE_CLIENT_SECRET as string, 
    }, 
  },
});
