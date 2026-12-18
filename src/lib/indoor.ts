import { booleanIntersects } from "@turf/boolean-intersects";
import type { FeatureCollection, LineString, Polygon, MultiPolygon, Feature, Position } from "geojson";
import { booleanPointInPolygon } from "@turf/boolean-point-in-polygon";

export function findIntersectingLines(
    building: Polygon | MultiPolygon,
    gopherWay: FeatureCollection<LineString>
) {
    const lines = [];

    for (const feature of gopherWay.features) {
        if (booleanIntersects(feature, building)) {
            lines.push(feature);
        }
    }

    return lines;
}

export function findBuildingPoints(
    building: Polygon | MultiPolygon,
    lines: Feature<LineString>[]
) {
    const points: Position[] = [];

    for (const line of lines) {
        const coordinates = line.geometry.coordinates;

        for (const coordinate of coordinates) {
            if (booleanPointInPolygon(coordinate, building)) {
                points.push(coordinate);
            }
        }
    }

    return points;
}