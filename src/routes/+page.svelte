<script lang="ts">
	import { authClient } from '../lib/auth.client';
	import MapLegend from '../lib/components/MapLegend.svelte';
	import RoutesPanel from '../lib/components/RoutesPanel.svelte';
	import Topbar from '../lib/components/Topbar.svelte';
	import { CampusMap } from 'umn-campus-map';
	import { bundledGopherWaySources } from 'umn-campus-map/gopher-way-data';

	let session = authClient.useSession();
	let searchQuery = $state('');
	let gopherWayMode = $state(false);
	let selectedBuildingId = $state<string | null>(null);
	let selectedFloor = $state<string | null>(null);
	let selectedSegmentId = $state<string | null>(null);
	let routesOpen = $state(false);

	const routeGroups = [
		{ title: 'Route1', detail: '3 mins' },
		{ title: 'Route2', detail: '12 mins' },
		{ title: 'Route3', detail: '15 mins' },
		{ title: 'Route4', detail: '11 mins' }
	];

	$effect(() => {
		if (!$session.isPending && !$session.data) {
			window.location.href = '/login';
		}
	});
</script>

<svelte:head>
	<title>GopherGo | UMN Campus Map</title>
	<meta
		name="description"
		content="Find buildings, plan routes, and explore the University of Minnesota campus."
	/>
</svelte:head>

<main
	class="relative flex h-dvh min-h-135 w-full flex-col overflow-hidden bg-[#e9e6e2] text-[#211a1c]"
>
	<div class="relative min-h-0 flex-1" aria-label="University of Minnesota campus map">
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
		<MapLegend visible={gopherWayMode} class="max-[38rem]:bottom-4" />
	</div>

	<Topbar bind:searchQuery />
	<RoutesPanel bind:open={routesOpen} {routeGroups} />
</main>
