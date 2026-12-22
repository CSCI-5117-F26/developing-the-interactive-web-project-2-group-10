<!-- <h1>New Route</h1> -->

<script lang="ts">
    import { onMount } from 'svelte';
    import { MapPin, UserRoundStar, ArrowLeft } from '@lucide/svelte';
    import Graph from 'node-dijkstra';
    import { graph } from '../../../lib/grouph';
    import { goto } from '$app/navigation';
    import { driver } from 'driver.js';
    import 'driver.js/dist/driver.css';
    import Topbar from '#lib/components/Topbar.svelte';

    let start = $state(null)
    let end = $state(null)
    let id = $state('');
    let name = $state('');
    let selectingStart = $state(true);
    let path: (string | number)[] = [];
    let centers: Record<string, number[]> = {};
    let connectors: any[] = [];
    let searchQuery = $state('');
    let L: any;
	let gopherWayMap: any;
	// let searchQuery = $state('');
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

    onMount(() => {
        function selectLocation(event: CustomEvent) {
            const buliding = event.detail;

            if (selectingStart) {
                start = buliding;
            }
            if (!selectingStart) {
                end = buliding;
            }

        }

        window.addEventListener('select-location', selectLocation);

        return () => {
            window.removeEventListener('select-location', selectLocation);
        };
    });

    onMount(async () => {
        for (const file of ['campus-buildings', 'gopher-way-connected-buildings']) {
            const data = await (await fetch(`/data/${file}.geojson`)).json();
            for (const f of data.features) {
                const name = f.properties.BLDG_NAME_LABEL ?? f.properties.NAME;
                centers[name] = f.geometry.coordinates.flat(Infinity).slice(0, 2);
            }
        }
    });

    const route = new Graph();

    for (const building in graph) {
        const weights: { [neighborhood: string]: number } = {};

        for (const neighbor in graph[building]) {
            if(graph[building][neighbor].d != null) weights[neighbor] = graph[building][neighbor].d;
        }

        route.addNode(building, weights);
    }

    // function findPath() {
    //     if (!start || !end) {
    //         return;
    //     }

    //     const result = route.path(start.name, end.name);

    //     if (!result) {
    //         return;
    //     }

    //     path = [];

    //     for (let i = 0; i < result.length; i++) {
    //         path.push(result[i]);

    //         if (i < result.length - 1) {
    //             path.push(graph[result[i]][result[i + 1]].id);
    //         }
    //     }
    // }

    function nearest(from: string, names: Iterable<string>) {
        const [x, y] = centers[from];
        let best = '', bestD = Infinity;
        for (const n of names) {
            if (!centers[n]) continue;
            const d = (centers[n][0] - x) ** 2 + (centers[n][1] - y) ** 2;
            if (d < bestD) { bestD = d; best = n; }
        }
        return best;
    }

    function reachable(from: string) {
        const seen = new Set([from]);
        const stack = [from];
        while (stack.length) {
            const n = stack.pop()!;
            for (const m in graph[n] ?? {}) {
                if (graph[n][m].d != null && !seen.has(m)) { seen.add(m); stack.push(m); }
            }
        }
        return seen;
    }

    const line = (a: string, b: string) => ({ type: 'LineString', coordinates: [centers[a], centers[b]] });

    function findPath() {
        if (!start || !end) return;
        connectors = [];

        const startAnchor = start.name in graph ? start.name : nearest(start.name, Object.keys(graph));
        const endAnchor = end.name in graph && reachable(startAnchor).has(end.name)
            ? end.name
            : nearest(end.name, reachable(startAnchor));

        const result = route.path(startAnchor, endAnchor);
        if (!result) return;

        path = [];
        for (let i = 0; i < result.length; i++) {
            path.push(result[i]);
            if (i < result.length - 1) path.push(graph[result[i]][result[i + 1]].id);
        }

        if (startAnchor !== start.name) { path.unshift(start.name); connectors.push(line(start.name, startAnchor)); }
        if (endAnchor !== end.name) { path.push(end.name); connectors.push(line(endAnchor, end.name)); }
    }

    async function saveRoute(event: SubmitEvent) {
        event.preventDefault();
        path = [];
        findPath();
        if (!path.length) {
            alert('Could not save route, gopher way is not connected')
            return;
        } 

        try {
            const response = await fetch('/routes/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ path, id, name, connectors })
            });
            alert(response.ok && !response.redirected ? 'Route saved!' : 'Could not save route');
            if (id) goto('/routes');
        } catch {
            alert('Could not save route');
        }
    }

    const SEEN_KEY2 = 'gogogo';

    const driverObj = driver({
        showButtons: ['next', 'close', 'previous'],
        showProgress: true,
        disableActiveInteraction: true,

        onDestroyed: () => localStorage.setItem(SEEN_KEY2, '1'),

        steps: [
            {
                popover: {
                    title: 'Create a route',
                    description: 'Choose two buildings on the map to plan your route.',
                    showButtons: ['next']
                }
            },
            {
                element: '#start',
                popover: {
                    title: 'Select Start',
                    description: 'Click a building on the map to set your starting point. Use this button to change it later.'
                }
            },
            {
                element: '#end',
                popover: {
                    title: 'Select End',
                    description: 'Select this button, then click your destination on the map.'
                }
            },
            {
                element: '#save',
                popover: {
                    title: 'Save your route',
                    description: 'Once both buildings are selected, click Save to add the route to My Routes.'
                }
            },
            {
                element: '#back',
                popover: {
                    title: 'click to back to homepage',
                    // description: 'Once both buildings are selected, click Save to add the route to My Routes.'
                }
            }
        ],
		onDestroyStarted: (element, step, { reason }) => {
    if (reason === "done" || confirm("Are you sure?")) {
      driverObj.destroy();
    }
  },
    });

    onMount(async () => {
        id = new URLSearchParams(window.location.search).get('edit') || '';
        if (id) {
            const response = await fetch('/api/route');
            const data = await response.json();
            const saved = data.results.find((saved: any) => saved._id === id);
            name = saved.name;
            start = { name: saved.path[0] } as any;
            end = { name: saved.path[saved.path.length - 1] } as any;
        }
        if (!localStorage.getItem(SEEN_KEY2)) {
            driverObj.drive();
        }
    });
    function searchBuilding(buildings) {
    const building = buildings[0];

    if (!building) return;

    searchQuery = building.name;

    document.querySelector('iframe')?.contentWindow?.dispatchEvent(
        new CustomEvent('search-building', {
            detail: building
        })
    );
}

    onMount(async () => {
    const response = await fetch('/data/campus-buildings.geojson');
    const data = await response.json();

    buildings = data.features.map((building) => ({
        id: building.properties.SITE_BUILDING,
        name: building.properties.BLDG_NAME_LABEL,
        location: building.geometry
    }));
});

</script>

<main class="flex h-dvh flex-col">
<Topbar bind:searchQuery bind:searchBuilding {searchResults}/>
<div class="relative flex flex-col min-h-0 flex-1">
    <iframe src="/map.html" title="creat new routes" class="h-full w-full border-0"></iframe>
    {#if id}
        <input aria-label="Route name" bind:value={name} class="absolute top-20 right-5 z-10 bg-white" />
    {/if}

    <div class="absolute top-5 right-5 z-10 flex sm:justify-end gap-3">
        <div class="select" class:border-2={selectingStart}>
            <button id="start" onclick={() => selectingStart = true}>
                <MapPin size={20} color="purple" />
                {start?.name ?? 'Select Start'}
            </button>
        </div>
        <div class="select" class:border-2={!selectingStart}>
            <button id="end" onclick={() => selectingStart = false}>
                <MapPin size={20} color="purple" />
                {end?.name ?? 'Select End'}
            </button>
        </div>
    </div>

    <form onsubmit={saveRoute}>
    <div class="element absolute bottom-5 right-3 z-10">
        <button class="hover:bg-gray-200 active:bg-gray-300" id="save" onclick={() => selectingStart = true}>
            <UserRoundStar size={20} color="purple" />
            {id ? 'Save Changes' : 'Save'}
        </button>
    </div>
    </form>

    <div class="element absolute bottom-5 left-3 z-10">
        <button id="back" onclick={() => goto(id ? '/routes' : '/')}>
            <ArrowLeft size={20} color="purple" />
            {id ? 'Cancel' : 'Back'}
        </button>
    </div>
</div>
</main>

<style>
    .select {
        align-items: center;
        align-content: center;
        padding: 5px;
        align-content: center;
        width: 90px;
        font-size: 12px;
        background-color: white;
        border-radius: 5px;
        border-color: #7a0019;
    }

    .element {
        align-items: center;
        align-content: center;
        padding: 5px;
        align-content: center;
        width: 50px;
        font-size: 12px;
        background-color: white;
        border-radius: 5px;
        border-color: #7a0019;
    }
</style>