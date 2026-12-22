import type { RequestEvent } from './$types';
import { db } from '#lib/mongo.ts';
import { ObjectId } from 'mongodb';

export async function POST(event: RequestEvent) {
    const request = event.request;
    const locals = event.locals;

    const { path, id, name, connectors } = await request.json();

    if (!locals.user) {
        return 0;
    }

    if (id) {
        await db.collection('routes').updateOne(
            { _id: new ObjectId(id), userId: new ObjectId(locals.user.id) },
            { $set: { name, path, connectors } }
        );
        return new Response();
    }

    await db.collection('routes').insertOne({
        userId: new ObjectId(locals.user.id),
        name: `${path[0]} → ${path[path.length - 1]}`,
        path,
        connectors: connectors ?? [],
        estimatedTime: null,
        createdAt: new Date()
    });

    return new Response();
}
