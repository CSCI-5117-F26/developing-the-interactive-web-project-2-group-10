import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building,dev } from "$app/env";
import { redirect } from "@sveltejs/kit";

const protectedPaths = ["/", "/map", "/profile", "/routes", "/saved", "/settings"];
// called everytime the server receives a request
export async function handle({ event, resolve }) {
  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  // Make session and user available on server
  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  }

  const path = event.url.pathname;
  const isProtected = protectedPaths.some((p) => path === p || path.startsWith(p + '/'));
  if (!dev && isProtected && !session) {
    redirect(303, "/login");
  }

  return svelteKitHandler({ event, resolve, auth, building });
}
