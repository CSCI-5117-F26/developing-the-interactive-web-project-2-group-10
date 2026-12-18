<!-- <h1>New Route</h1> -->

<script>
    import { onMount } from 'svelte';
    import { MapPin } from '@lucide/svelte';

    let start = $state(null)
    let end = $state(null)
    let selectingStart = $state(true);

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
	</div>

    <div class="absolute top-5 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        <button onclick={() => selectingStart = true}>
        <MapPin size={20} color="green" />
            {start?.name ?? 'Select Start'}
        </button>
        <button onclick={() => selectingStart = false}>
        <MapPin size={20} color="green" />
            {end?.name ?? 'Select End'}
        </button>
    </div>
    
</main>