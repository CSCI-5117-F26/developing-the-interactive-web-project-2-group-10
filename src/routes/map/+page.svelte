<script lang="ts">
	import { CampusMap, ROUTE_MODE_COLORS, type CampusMapIndex } from 'umn-campus-map';
	import { bundledGopherWaySources } from 'umn-campus-map/gopher-way-data';
	import { getBuildingInfo } from 'umn-campus-map/building-info';
	import { loadRouteGraph, planHybridRoute, type PlannedRoute } from 'umn-campus-map/routing';

	void [CampusMap, ROUTE_MODE_COLORS, bundledGopherWaySources, getBuildingInfo, loadRouteGraph, planHybridRoute];
	export type { CampusMapIndex, PlannedRoute };

	let gopherWayMode = $state(false);

	let selectedBuildingId = $state<string | null>(null);
	let selectedFloor = $state<string | null>(null);
	let selectedSegmentId = $state<string | null>(null);
</script>

<svelte:head>
	<title>GopherGo | UMN Gopher Way Map</title>
	<meta
		name="description"
		content="An interactive preview of the UMN Twin Cities Gopher Way network."
	/>
	<meta name="theme-color" content="#7a0019" />
</svelte:head>

<main class="h-dvh w-full overscroll-none bg-[#e9e6e2] p-0 text-[#211a1c] md:p-4">
	<div
		class="relative h-full overflow-hidden md:rounded-2xl md:border md:border-[#d8d2d3] md:shadow-[0_1rem_2.5rem_rgb(70_39_45_/_12%)]"
	>
		<CampusMap
			gopherWaySources={bundledGopherWaySources}
			variant="fill"
			maxZoom={21}
			showLegend={false}
			selectable
			bind:gopherWayMode
			bind:selectedBuildingId
			bind:selectedFloor
			bind:selectedSegmentId
		/>
		<MapLegend visible={gopherWayMode} />
	</div>
</main>
