import PathFinder, { pathToGeoJSON } from "geojson-path-finder";
import type { Feature, Point } from "geojson";

export async function findGopherRoute() {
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
            coordinates: [-93.2329305923049, 44.9749585003361], 
        }
    }

    const finish: Feature<Point> = {
        type: "Feature",
        properties: {},
        geometry: {
            type: "Point",
            coordinates: [-93.2335482505381, 44.9749756577225],
        }
    }

    const pathLineString = pathToGeoJSON(pathFinder.findPath(start, finish));
    console.log("pathLineString:: ", pathLineString);
    return pathLineString;
}
