<!-- <h1>New Route</h1> -->

<script lang="ts">
    import { onMount } from 'svelte';
    import { MapPin, UserRoundStar, ArrowLeft } from '@lucide/svelte';
    import Graph from 'node-dijkstra';
    import { graph } from '../../../lib/grouph';
    import { goto } from '$app/navigation';

    let start = $state(null)
    let end = $state(null)
    let selectingStart = $state(true);
    let path: (string | number)[] = [];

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

    const route = new Graph();

    for (const building in graph) {
        const weights: { [neighborhood: string]: number } = {};

        for (const neighbor in graph[building]) {
            if(graph[building][neighbor].d != null) weights[neighbor] = graph[building][neighbor].d;
        }

        route.addNode(building, weights);
    }

    function findPath() {
        if (!start || !end) {
            return;
        }

        const result = route.path(start.name, end.name);

        if (!result) {
            return;
        }

        path = [];

        for (let i = 0; i < result.length; i++) {
            path.push(result[i]);

            if (i < result.length - 1) {
                path.push(graph[result[i]][result[i + 1]].id);
            }
        }
    }

    async function saveRoute(event: SubmitEvent) {
        event.preventDefault();
        path = [];
        findPath();
        if (!path.length) return;

        try {
            const response = await fetch('/routes/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ path })
            });
            alert(response.ok && !response.redirected ? 'Route saved!' : 'Could not save route');
        } catch {
            alert('Could not save route');
        }
    }

</script>

<main>
<div class="relative h-dvh">
    <iframe src="/map.html" title="creat new routes" class="h-full w-full border-0"></iframe>

    <div class="absolute top-5 right-5 z-10 flex sm:justify-end gap-3">
        <button onclick={() => selectingStart = true}>
            <MapPin size={20} color="purple" />
            {start?.name ?? 'Select Start'}
        </button>
        <button onclick={() => selectingStart = false}>
            <MapPin size={20} color="purple" />
            {end?.name ?? 'Select End'}
        </button>
    </div>

    <form onsubmit={saveRoute}>
    <div class="absolute bottom-5 right-3 z-10">
        <button onclick={() => selectingStart = true}>
            <UserRoundStar size={20} color="purple" />
            Save
        </button>
    </div>
    </form>

    <div class="absolute bottom-5 left-3 z-10">
        <button onclick={() => goto("/")}>
            <ArrowLeft size={20} color="purple" />
            Back
        </button>
    </div>
</div>
</main>