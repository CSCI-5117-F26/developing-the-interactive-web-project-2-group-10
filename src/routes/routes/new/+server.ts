import type { RequestEvent } from './$types';
import { db } from '#lib/mongo.ts';

export async function POST(event: RequestEvent) {
    const request = event.request;
    const locals = event.locals;

    const { path } = await request.json();

    if (!locals.user) {
        return 0;
    }

    await db.collection('routes').insertOne({
        userId: locals.user.id,
        path
    });

    return new Response();
}