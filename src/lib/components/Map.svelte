<script>
    import { onMount, onDestroy } from 'svelte';
    import 'leaflet/styles.css';
   
    let mapElement;
    let gopherWayMap;
    let destroyed = false;
    
    onMount(async () => {
        const { LeafletMap, TileLayer } = await import('leaflet');

        if (destroyed || !mapElement) {
            return;
        }

        gopherWayMap = new LeafletMap(mapElement).setView([51.505, -0.09], 13);
        new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(gopherWayMap);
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