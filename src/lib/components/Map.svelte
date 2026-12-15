<script>
    import { onMount, onDestroy } from 'svelte';
    import 'leaflet/styles.css';
   
    let mapElement;
    let gopherWayMap;
    let locationMarker;
    let destroyed = false;
    
    onMount(async () => {
        const { LeafletMap, TileLayer, CircleMarker, GeoJSON } = await import('leaflet');

        if (destroyed || !mapElement) {
            return;
        }

        gopherWayMap = new LeafletMap(mapElement).setView([44.9779863, -93.2074108], 13);

        gopherWayMap.on('locationfound', (event) => {
            if (destroyed || !gopherWayMap) return;
            if (locationMarker) {
                locationMarker.setLatLng(event.latlng);
            } else {
                locationMarker = new CircleMarker(event.latlng).addTo(gopherWayMap);
            }
        });
        window.addEventListener('show-location', () => {
            gopherWayMap?.locate({ setView: true, maxZoom: 16 });
        });

        new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(gopherWayMap);

        try {
            const response = await fetch('/data/gopher-way.geojson');
            if (!response.ok) {
                throw new Error(`Could not load map data: ${response.status}`);
            }

            const gopherWayData = await response.json();
            if (destroyed || !gopherWayMap) return;

            const gopherWayLayer = new GeoJSON(gopherWayData, {
                style: {
                    color: '#7a0019',
                    weight: 4,
                    opacity: 0.85
                },
                onEachFeature: function (feature, layer) {
                    const properties = feature.properties || {};
                    const building = properties.BLDG_NAME_LABEL || 'Unknown building';
                    const floor = properties.SITE_BUILDING_FLOOR || 'Unknown floor';

                    layer.bindPopup(
                        `<strong>${building}</strong><br>Floor: ${floor}`
                    );
                }
            }).addTo(gopherWayMap);

            const gopherWayBounds = gopherWayLayer.getBounds();
            if (gopherWayBounds.isValid()) {
                gopherWayMap.fitBounds(gopherWayBounds.pad(0.05));
            }
        } catch (error) {
            console.error('Unable to load Gopher Way data.', error);
        }
    });

    onDestroy(() => {
        destroyed = true;
        if(gopherWayMap) {
            gopherWayMap.remove();
            gopherWayMap = null;
        }
    })
</script>

<div id="gopher-way-map" bind:this={mapElement}></div>

<style>
    #gopher-way-map {
        height: 100dvh;
        width: 100%;
    }
</style>