<script lang="ts">
	import { CampusMap } from 'umn-campus-map';
	import { bundledGopherWaySources } from 'umn-campus-map/gopher-way-data';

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
</svelte:head>

<main>
	<CampusMap
		gopherWaySources={bundledGopherWaySources}
		selectable
		bind:selectedBuildingId
		bind:selectedFloor
		bind:selectedSegmentId
	/>
</main>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	:global(body) {
		margin: 0;
		min-width: 320px;
		color: #211a1c;
		background: #e9e6e2;
		font-family:
			Inter,
			ui-sans-serif,
			system-ui,
			-apple-system,
			BlinkMacSystemFont,
			'Segoe UI',
			sans-serif;
	}

	main {
		width: 100%;
		max-width: 30rem;
		min-height: 100dvh;
		margin: 0 auto;
	}

	@media (min-width: 30rem) {
		main {
			padding: 1rem;
		}
	}
</style>
