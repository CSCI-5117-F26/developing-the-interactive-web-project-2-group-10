import PathFinder, { pathToGeoJSON } from "geojson-path-finder";
import type { Feature, Point, Position } from "geojson";

export async function findGopherRoute(startCoordinate: Position, endCoordinate: Position) {
    const res = await fetch("/data/gopher-way-normalized.geojson");
    const geojson = await res.json();
    const pathFinder = new PathFinder(geojson, {
        tolerance: 5e-5,
    });

    const start: Feature<Point> = {
        type: "Feature",
        properties: {},
        geometry: {
            type: "Point",
            coordinates: startCoordinate,
        }
    }

    const finish: Feature<Point> = {
        type: "Feature",
        properties: {},
        geometry: {
            type: "Point",
            coordinates: endCoordinate,
        }
    }

    const pathLineString = pathToGeoJSON(pathFinder.findPath(start, finish));
    console.log("pathLineString:: ", pathLineString);
    return pathLineString;
}
