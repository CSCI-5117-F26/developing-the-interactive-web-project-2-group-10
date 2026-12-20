import { routes } from "#lib/mongo.js";
import type { RequestHandler } from "@sveltejs/kit";
import { ObjectId } from "mongodb";

export const GET: RequestHandler = async ({ locals }) => {
    const results = await routes.find({
        userId: new ObjectId(locals.user.id),
    }).sort({ createdAt: -1 }).toArray();

    console.log(results);

    return Response.json({
        results: results,
    });
};

export const DELETE: RequestHandler = async ({ request }) => {
    const { id } = await request.json();

    const result = await routes.deleteOne({
        _id: new ObjectId(id),
    });

    return Response.json({
        result: result,
    });
};
