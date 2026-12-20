<!-- <h1>New Route</h1> -->

<script lang="ts">
    import { onMount } from 'svelte';
    import { MapPin, UserRoundStar, ArrowLeft } from '@lucide/svelte';

    let start = $state(null)
    let end = $state(null)
    let selectingStart = $state(true);
    let path: (string | number)[] = [];

    onMount(() => {
        function selectLocation(event) {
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

    <div class="absolute bottom-5 right-3 z-10">
        <button onclick={() => selectingStart = true}>
            <UserRoundStar size={20} color="purple" />
            Save
        </button>
    </div>

    <div class="absolute bottom-5 left-3 z-10">
        <button onclick={() => window.history.back()}>
            <ArrowLeft size={20} color="purple" />
            Back
        </button>
    </div>
</div>
</main>