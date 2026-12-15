<script lang="ts">
	import { dev } from '$app/env';
	import { onMount } from 'svelte';
	import { authClient } from '../lib/auth.client';
	import RoutesPanel from '../lib/components/RoutesPanel.svelte';
	import Topbar from '../lib/components/Topbar.svelte';
	import { findGopherRoute } from "../lib/router.ts";

	let session = authClient.useSession();
	let searchQuery = $state('');
	let routesOpen = $state(false);

	const routeGroups = [
		{ title: 'Route1', detail: '3 mins' },
		{ title: 'Route2', detail: '12 mins' },
		{ title: 'Route3', detail: '15 mins' },
		{ title: 'Route4', detail: '11 mins' }
	];

	$effect(() => {
		if (!dev && !$session.isPending && !$session.data) {
			window.location.href = '/login';
		}
	});

	async function handleTest() {
		const result = await findGopherRoute();
		console.log("result:: ", result);
	}
	onMount(async () => {
		await handleTest();
	})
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
	<div class="relative min-h-0 flex-1">
		<iframe src="/map.html" title="GopherGo campus map" class="h-full w-full border-0"></iframe>
	</div>

	<Topbar bind:searchQuery />
	<RoutesPanel bind:open={routesOpen} {routeGroups} />
</main>
