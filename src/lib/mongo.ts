import { MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db('todo')
export const users = db.collection('user');
export const items = db.collection('todo_items');
export const categories = db.collection('category');
