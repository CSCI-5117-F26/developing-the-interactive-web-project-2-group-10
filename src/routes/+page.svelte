<script lang="ts">
	import { dev } from '$app/env';
	import { onMount } from 'svelte';
	import { authClient } from '../lib/auth.client';
	import RoutesPanel from '../lib/components/RoutesPanel.svelte';
	import Topbar from '../lib/components/Topbar.svelte';
	import { findGopherRoute } from "../lib/router.ts";

	let L: any;
	let gopherWayMap: any;
	let dot: any;
	let session = authClient.useSession();
	let searchQuery = $state('');
	let routesOpen = $state(false);
	let buildings = $state([]);
	let currentBuildingLayer = $state();
	let searchResults = $derived(
		buildings.filter((building) =>
			building.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
		)
	);
	let routeGroups = $state([]);
	let hallway: any;
	let routeLayer: any;

	$effect(() => {
		if (!dev && !$session.isPending && !$session.data) {
			window.location.href = '/';
		}
	});

	async function handleTest() {
		const result = await findGopherRoute(
			[-93.2329305923049, 44.9749585003361],
			[-93.2335482505381, 44.9749756577225]
		);
		console.log("result:: ", result);
	}

	async function loadRoutes() {
        const response = await fetch(`/api/route`, {
            method: 'GET',
        });
        
        const result = await response.json();
        routeGroups = result.results;
    }

	function selectLocation(id, name) {
		window.parent.dispatchEvent(
			new CustomEvent('select-location', { detail: { id, name } })
		);
	}

	function searchBuilding(building) {
		if (currentBuildingLayer) {
			gopherWayMap.removeLayer(currentBuildingLayer);
		}

		const layer = L.geoJSON(building[0].location);
		const bounds = layer.getBounds();

		if (bounds.isValid()) {
			gopherWayMap.fitBounds(bounds.pad(0.5));
		}
		
		searchQuery = building[0].name;
		layer.bindPopup(`<strong>${searchQuery}</strong>`);
		layer.addTo(gopherWayMap);
		layer.openPopup();

		currentBuildingLayer = layer;
	}

	function deselectBuilding() {
		if (currentBuildingLayer) {
			gopherWayMap.removeLayer(currentBuildingLayer);
			currentBuildingLayer = undefined;
		}
	}

	function routeHighlight(path, connectors = []) {
		if (routeLayer) routeLayer.remove();

		routeLayer = L.featureGroup([
			L.geoJSON(hallway, {
				filter: (line) => path.includes(line.properties.OBJECTID),
				style: { color: 'oklch(70.7% 0.165 254.624)', weight: 8 } }),
			...connectors.map((c) => L.geoJSON(c, { style: { color: 'oklch(70.7% 0.165 254.624)', weight: 8, dashArray: '8 8' } }))
		]).addTo(gopherWayMap);

		gopherWayMap.invalidateSize();
		gopherWayMap.fitBounds(routeLayer.getBounds());
	}

	async function getRoute(routeId) {
		const response = await fetch('/api/route');
		const data = await response.json();
		const selectedRoute = data.results.find((route) => route._id == routeId);

		if (selectedRoute) {
			routeHighlight(selectedRoute.path);
		}
	}

	onMount(async () => {
		loadRoutes();
		await handleTest();
		L = window.L;

		gopherWayMap = L.map('gopher-way-map', {
			maxBounds: [[44.960, -93.260], [44.998, -93.168]],
			maxBoundsViscosity: 1,
			minZoom: 12
		});
		window.addEventListener('show-location', () => {
			gopherWayMap.locate({ setView: true, maxZoom: 16 });
		});

		gopherWayMap.on('locationfound', (event) => {
			if (dot) dot.setLatLng(event.latlng);
			else dot = L.circleMarker(event.latlng, { interactive: false }).addTo(gopherWayMap);
		});

		gopherWayMap.on('click', deselectBuilding);

		L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 19,
			attribution: '&copy; OpenStreetMap contributors'
		}).addTo(gopherWayMap);

		fetch('/data/gopher-way.geojson')
			.then((response) => {
				if (!response.ok) {
					throw new Error(`Could not load map data: ${response.status}`);
				}

				return response.json();
			})
			.then((gopherWayData) => {
				hallway = gopherWayData;
				const gopherWayLayer = L.geoJSON(gopherWayData, {
					style: {
						color: '#7a0019',
						weight: 5,
						opacity: 0.85
					},
					interactive: false
				}).addTo(gopherWayMap);

				const gopherWayBounds = gopherWayLayer.getBounds();
				if (gopherWayBounds.isValid()) {
					gopherWayMap.fitBounds(gopherWayBounds.pad(0.05));
				}
			})
			.catch((error) => {
				console.error('Unable to load Gopher Way data.', error);
			});

		const secondaryStyle = {
			color: '#ffb81c',
			weight: 0.5,
			fillColor: '#ffde7a',
			fillOpacity: 0.35
		};

		fetch('/data/gopher-way-route.geojson')
			.then((response) => response.json())
			.then((routeData) => {
				L.geoJSON(routeData, {
					style: secondaryStyle,
					interactive: false
				}).addTo(gopherWayMap);
			});

		function bindBuilding(feature, layer) {
			const properties = feature.properties;
			const id = properties.SITE_BUILDING ?? `gw-${properties.OBJECTID}`;
			const name = properties.BLDG_NAME_LABEL ?? properties.NAME;

			layer.bindPopup(`<strong>${name}</strong>`);
			layer.on('click', () => {
				selectLocation(id, name);
				gopherWayMap.panTo(layer.getBounds().getCenter());
				searchBuilding([{ name, location: feature.geometry }]);
			});
		}

		const buildingOptions = {
			style: secondaryStyle,
			onEachFeature: bindBuilding,
		};

		fetch('/data/gopher-way-connected-buildings.geojson')
			.then((response) => response.json())
			.then((data) => {
				L.geoJSON(data, buildingOptions).addTo(gopherWayMap).bringToBack();
			});

		fetch('/data/campus-buildings.geojson')
			.then((response) => response.json())
			.then((data) => {
				const loc = L.geoJSON(data, buildingOptions);
				loc.addTo(gopherWayMap);

				buildings = data["features"].map((building) =>
					{
						return {
							id: building["properties"]["SITE_BUILDING"],
							name: building["properties"]["BLDG_NAME_LABEL"],
							location: building["geometry"],
						}
					}
				);
			});

			let routeId = new URLSearchParams(window.location.search).get('route') ?? '-1';
			if (routeId != -1) {
				getRoute(routeId);
			}
	})
</script>

<svelte:head>
	<title>GopherGo | UMN Campus Map</title>
	<meta
		name="description"
		content="Find buildings, plan routes, and explore the University of Minnesota campus."
	/>
	<link
		rel="stylesheet"
		href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
	/>
    <script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        crossorigin="anonymous"
    ></script>
</svelte:head>

<main
	class="relative flex h-dvh min-h-135 w-full flex-col overflow-hidden bg-[#e9e6e2] text-[#211a1c]"
>
	<div class="relative min-h-0 flex-1">
		<div id="gopher-way-map" class="absolute inset-0"></div>
	</div>

	<Topbar bind:searchQuery bind:searchBuilding {searchResults}/>
	<RoutesPanel bind:open={routesOpen} {routeGroups} {routeHighlight} />
</main>
