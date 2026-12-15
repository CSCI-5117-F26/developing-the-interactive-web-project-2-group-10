import json

with open("static/data/gopher-way.geojson", "r") as file:
    data = json.load(file)
    features = data["features"]

output = []

for feature in features:
    if feature["geometry"]["type"] == "LineString":
        output.append(feature)
    else:
        coordinates = feature["geometry"]["coordinates"]
        for i in range(len(coordinates)):
            new_feature = dict(feature)
            new_feature["geometry"] = {
                "type": "LineString",
                "coordinates": coordinates[i]
            }
            output.append(new_feature)

data = {
    "type": "FeatureCollection",
    "features": output
}

json_str = json.dumps(data, indent = 4)

with open("static/data/gopher-way-normalized.geojson", "w") as file:
    file.write(json_str)
