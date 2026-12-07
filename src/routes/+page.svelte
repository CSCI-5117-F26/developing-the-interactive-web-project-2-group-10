<script lang="ts">
	import {
		ArrowRight,
		ChevronDown,
		ChevronUp,
		CircleUserRound,
		LocateFixed,
		Plus,
		Route,
		Search,
		X
	} from '@lucide/svelte';
	import { authClient } from '../lib/auth.client';
	import Logo from '../lib/components/Logo.svelte';
	import MapLegend from '../lib/components/MapLegend.svelte';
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
		if (!$session.data) {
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

<main class="app-shell">
	<div class="map-layer" aria-label="University of Minnesota campus map">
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

	<header class="topbar" aria-label="GopherGo navigation">
		<div class="topbar-content">
			<div class="logo-area">
				<Logo />
			</div>

			<form class="search-bar" onsubmit={(event) => event.preventDefault()}>
				<Search size={20} strokeWidth={2.2} aria-hidden="true" />
				<input
					bind:value={searchQuery}
					aria-label="Search buildings and locations"
					placeholder="Search buildings, locations, or routes"
					type="search"
				/>
				{#if searchQuery}
					<button
						type="button"
						class="clear-search"
						aria-label="Clear search"
						title="Clear search"
						onclick={() => (searchQuery = '')}
					>
						<X size={17} />
					</button>
				{/if}
			</form>

			<a class="profile-trigger" href="/profile" aria-label="Open profile" title="Profile">
				<CircleUserRound size={29} strokeWidth={1.8} />
			</a>
		</div>
	</header>

	<section class="routes-panel" aria-labelledby="routes-title">
		<div class="routes-heading">
			<div class="routes-title-wrap">
				<div class="routes-icon" aria-hidden="true">
					<Route size={20} strokeWidth={2.3} />
				</div>
				<div>
					<h1 id="routes-title">My Routes</h1>
				</div>
			</div>

			<div class="routes-actions">
				<button
					type="button"
					class="location-button"
					title="Use my current location"
				>
					<LocateFixed size={18} />
					<span>Current location</span>
				</button>
				<a class="new-route-button" href="/routes/new" title="Create a new route">
					<Plus size={18} strokeWidth={2.7} />
					<span>New route</span>
				</a>
				<button
					type="button"
					class="panel-toggle"
					aria-controls="routes-list"
					aria-expanded={routesOpen}
					aria-label={routesOpen ? 'Collapse my routes' : 'Expand my routes'}
					title={routesOpen ? 'Collapse my routes' : 'Expand my routes'}
					onclick={() => (routesOpen = !routesOpen)}
				>
					{#if routesOpen}
						<ChevronDown size={19} />
					{:else}
						<ChevronUp size={19} />
					{/if}
				</button>
			</div>
		</div>

		{#if routesOpen}
			<div id="routes-list" class="route-list">
				{#each routeGroups as routeGroup (routeGroup.title)}
					<button
						type="button"
						class="route-card"
						aria-label={'Show ' + routeGroup.title + ' routes'}
					>
						<span class="route-card-copy">
							<strong>{routeGroup.title}</strong>
							<small>{routeGroup.detail}</small>
						</span>
					</button>
				{/each}
				<a class="all-routes-link" href="/routes">
					<span>View all routes</span>
					<ArrowRight size={17} />
				</a>
			</div>
		{/if}
	</section>
</main>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		min-width: 320px;
		background: #e9e6e2;
	}

	:global(body) {
		overflow: hidden;
	}

	:global(*) {
		box-sizing: border-box;
	}

	:global(button),
	:global(a),
	:global(input) {
		font: inherit;
	}

	.app-shell {
		position: relative;
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100dvh;
		min-height: 540px;
		overflow: hidden;
		color: #211a1c;
		background: #e9e6e2;
	}

	.map-layer {
		position: relative;
		flex: 1 1 auto;
		min-height: 0;
	}

	:global(.map-layer .legend) {
		bottom: 1.5rem;
	}

	.topbar {
		position: relative;
		order: -1;
		flex: 0 0 auto;
		z-index: 700;
		width: 100%;
		padding: 0.9rem 1rem;
		background: #e9e6e2;
	}

	.topbar-content {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 0.75rem;
		align-items: center;
		width: min(100%, 76rem);
		margin: 0 auto;
	}

	.profile-trigger {
		border: 1px solid rgb(122 0 25 / 13%);
		box-shadow: 0 0.5rem 1.5rem rgb(56 30 36 / 16%);
	}

	.logo-area {
		display: flex;
		align-items: center;
		height: 3rem;
		min-height: 3rem;
		padding: 0 0.65rem;
		border: 1px solid rgb(122 0 25 / 13%);
		border-radius: 1rem;
		color: #211a1c;
		background: rgb(255 255 255 / 96%);
		box-shadow: 0 0.5rem 1.5rem rgb(56 30 36 / 16%);
	}

	.logo-area :global(.logo) {
		padding: 0;
		font-size: 1rem;
	}

	.logo-area :global(.icon) {
		width: 2.1rem;
		height: 2.1rem;
	}

	.search-bar {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
		min-height: 3.25rem;
		padding: 0 0.95rem;
		border: 0;
		border-radius: 999px;
		color: #5f6368;
		background: #fff;
		box-shadow: 0 2px 8px rgb(60 64 67 / 28%);
		transition:
			box-shadow 160ms ease,
			background-color 160ms ease;
	}

	.search-bar input {
		width: 100%;
		min-width: 0;
		border: 0;
		outline: 0;
		color: #211a1c;
		background: transparent;
		font-size: 0.95rem;
	}

	.search-bar input::placeholder {
		color: #8d8083;
	}

	.clear-search {
		display: grid;
		place-items: center;
		width: 1.8rem;
		height: 1.8rem;
		padding: 0;
		border: 0;
		border-radius: 999px;
		color: #5f6368;
		background: transparent;
		cursor: pointer;
	}

	.profile-trigger {
		display: grid;
		place-items: center;
		width: 3.25rem;
		height: 3.25rem;
		border-radius: 1rem;
		color: #7a0019;
		background: rgb(255 255 255 / 96%);
		text-decoration: none;
	}

	.profile-trigger:hover {
		background: #fff7df;
	}

	.clear-search:hover {
		background: #f1f3f4;
	}

	.profile-trigger:focus-visible,
	.clear-search:focus-visible,
	.location-button:focus-visible,
	.new-route-button:focus-visible,
	.route-card:focus-visible,
	.all-routes-link:focus-visible {
		outline: 3px solid rgb(255 222 122 / 90%);
		outline-offset: 2px;
	}

	.search-bar:focus-within {
		outline: 0;
		box-shadow:
			0 2px 8px rgb(60 64 67 / 28%),
			0 0 0 3px rgb(122 0 25 / 18%);
	}

	.routes-panel {
		position: relative;
		order: 1;
		flex: 0 0 auto;
		width: 100%;
		max-height: min(45vh, 25rem);
		overflow-y: auto;
		padding: 1rem;
		border-top: 1px solid rgb(122 0 25 / 15%);
		border-radius: 1.35rem 1.35rem 0 0;
		background: rgb(255 255 255 / 97%);
		box-shadow: 0 -0.5rem 1.5rem rgb(56 30 36 / 15%);
	}

	.routes-heading,
	.route-list {
		width: min(100%, 76rem);
		margin: 0 auto;
	}

	.routes-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid #eee6e7;
	}

	.routes-title-wrap,
	.routes-actions,
	.location-button,
	.new-route-button,
	.route-card,
	.all-routes-link {
		display: flex;
		align-items: center;
	}

	.routes-title-wrap {
		gap: 0.7rem;
		min-width: 0;
	}

	.routes-icon {
		display: grid;
		flex: 0 0 auto;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		border-radius: 0.8rem;
		color: #7a0019;
		background: #fff0b8;
	}

	.routes-title-wrap h1 {
		margin: 0;
		color: #211a1c;
		font-size: 1.05rem;
		font-weight: 800;
	}

	.routes-actions {
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.45rem;
	}

	.location-button,
	.new-route-button {
		gap: 0.4rem;
		min-height: 2.35rem;
		padding: 0 0.7rem;
		border: 1px solid #eadfe1;
		border-radius: 0.7rem;
		font-size: 0.78rem;
		font-weight: 700;
		text-decoration: none;
		white-space: nowrap;
	}

	.panel-toggle {
		display: grid;
		flex: 0 0 auto;
		place-items: center;
		width: 2.35rem;
		height: 2.35rem;
		padding: 0;
		border: 1px solid #eadfe1;
		border-radius: 0.7rem;
		color: #7a0019;
		background: #fff;
		cursor: pointer;
	}

	.location-button {
		max-width: 10rem;
		overflow: hidden;
		color: #7a0019;
		background: #fff;
		cursor: pointer;
	}

	.location-button span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.new-route-button {
		border-color: #7a0019;
		color: #fff;
		background: #7a0019;
	}

	.location-button:hover {
		background: #fff7df;
	}

	.panel-toggle:hover {
		background: #fff7df;
	}

	.new-route-button:hover {
		background: #590014;
	}

	.route-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
		padding-top: 0.75rem;
	}

	.route-card {
		display: flex;
		min-height: 7rem;
		min-width: 0;
		align-items: flex-end;
		padding: 1rem;
		border: 0;
		border-radius: 1rem;
		color: #211a1c;
		background: #e3c7c8;
		cursor: pointer;
		font: inherit;
		text-decoration: none;
		text-align: left;
	}

	.route-card:hover {
		background: #d9b8ba;
	}

	.route-card-copy {
		display: grid;
		min-width: 0;
		gap: 0.15rem;
	}

	.route-card-copy strong,
	.route-card-copy small {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.route-card-copy strong {
		color: #66595b;
		font-size: 1rem;
		line-height: 1.15;
	}

	.route-card-copy small {
		color: #fff;
		font-size: 0.9rem;
		font-weight: 700;
	}

	.all-routes-link {
		grid-column: 1 / -1;
		justify-content: center;
		gap: 0.35rem;
		padding-top: 0.45rem;
		color: #7a0019;
		font-size: 0.78rem;
		font-weight: 800;
		text-decoration: none;
	}

	@media (max-width: 38rem) {
		.topbar {
			padding: 0.65rem;
		}

		.topbar-content {
			grid-template-columns: auto minmax(0, 1fr) auto;
			gap: 0.45rem;
		}

		.logo-area {
			width: 3.25rem;
			justify-content: center;
			padding: 0;
		}

		.logo-area :global(.logo) {
			padding: 0;
		}

		.logo-area :global(.logo span) {
			display: none;
		}

		.search-bar {
			min-height: 3.25rem;
			padding: 0 0.75rem;
		}

		.search-bar input {
			font-size: 0.82rem;
		}

		.profile-trigger {
			width: 3.25rem;
		}

		.routes-panel {
			max-height: min(52vh, 23rem);
			padding: 0.85rem 0.65rem 1rem;
			border-radius: 1.15rem 1.15rem 0 0;
		}

		.routes-heading {
			align-items: flex-start;
			flex-direction: column;
			gap: 0.75rem;
		}

		.routes-actions {
			width: 100%;
			justify-content: space-between;
		}

		.location-button,
		.new-route-button {
			flex: 1 1 0;
			justify-content: center;
		}

		:global(.map-layer .legend) {
			bottom: 1rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		* {
			scroll-behavior: auto !important;
			transition: none !important;
		}
	}
</style>
