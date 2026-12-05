<script lang="ts">
	import { CampusMap } from 'umn-campus-map';
	import { bundledGopherWaySources } from 'umn-campus-map/gopher-way-data';
	import MapLegend from '../../lib/components/MapLegend.svelte';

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

<main>
	<div class="map-shell">
		<CampusMap
			gopherWaySources={bundledGopherWaySources}
			variant="fill"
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

<style>
	:global(*) {
		box-sizing: border-box;
	}

	:global(html),
	:global(body) {
		/* The map handles every drag: no pull-to-refresh or page bounce. */
		overscroll-behavior: none;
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

	/* Phone first: the map fills the whole screen, portrait or landscape. */
	main {
		width: 100%;
		height: 100dvh;
	}

	.map-shell {
		position: relative;
		height: 100%;
		overflow: hidden;
	}

	/* Tablets and desktops: a framed card that still uses the whole window. */
	@media (min-width: 48rem) and (min-height: 30rem) {
		main {
			padding: 1rem;
		}

		.map-shell {
			border: 1px solid #d8d2d3;
			border-radius: 1.25rem;
			box-shadow: 0 1rem 2.5rem rgb(70 39 45 / 12%);
		}
	}
</style>
