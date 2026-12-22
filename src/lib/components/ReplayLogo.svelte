<script lang="ts">
	import { MapPin } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import { driver } from 'driver.js';
	import 'driver.js/dist/driver.css';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	interface Props {
		class?: string;
		compact?: boolean;
	}

	let { class: className, compact = false }: Props = $props();

	const SEEN_KEY = 'seen-pdf-export';

	function showFeatureAnnouncement() {
    const driverObj = driver({
        showButtons: ['next', 'close', 'previous'],
        onElementMissing: 'previousAction',
		// allowClose: false,
  		showProgress: true,

        onDestroyed: () => localStorage.setItem(SEEN_KEY, '1'),

        steps: [
            {
				advanceOn: "click",
                popover: {
                    title: 'Welcome to GopherGo!',
                    description: 'Let me show you how to use it.',
					showButtons: ['next'],
                }
            },
            {
                element: '.search_box',
                popover: {
                    title: 'Search Buildings Here',
                    description: 'Search for any building on campus.'
                }
            },
            {
                element: '.current_button',
                popover: {
                    title: 'Current Location',
                    description: 'Find your current location on the map.'
                }
            },
            {
                element: '.toggle_button',
                advanceOn: 'click',
                allowedElements: '#routes-list',
                popover: {
                    title: 'My Routes',
                    instruction: 'Click the arrow to expand your routes.'
                }
            },
            {
                element: '#routes-list',
                waitForElement: 500,
                popover: {
                    title: 'Saved Routes',
                    description: 'Your saved routes will appear here.'
                }
            },
            {
                element: '.new_button',
				disableActiveInteraction: true,
                popover: {
                    title: 'Create a New Route',
                    description: 'Click here to create your own route.'
                }
            }
        ],
		onDestroyStarted: (element, step, { reason }) => {
    if (reason === "done" || confirm("Are you sure?")) {
      driverObj.destroy();
    }
  },
    });

    driverObj.drive();
}

	function replayFeatureAnnouncement() {
		localStorage.removeItem(SEEN_KEY);
		localStorage.removeItem('gogogo');
        goto("/");
		showFeatureAnnouncement();
	}

	onMount(() => {
		if (!localStorage.getItem(SEEN_KEY)) {
			showFeatureAnnouncement();
		}
	});
</script>

<div
	role="button"
	tabindex="0"
	aria-label="Replay the GopherWay guide"
	title="Replay the GopherWay guide"
	onclick={replayFeatureAnnouncement}
	onkeydown={(event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			replayFeatureAnnouncement();
		}
	}}
	class={cn(
		'flex items-center gap-3 p-[5px] font-serif text-2xl font-bold',
		compact && 'text-base',
		className
	)}
>
	<div
		class={cn(
			'grid size-10 place-items-center rounded-[10px] bg-[#ffde7a] text-[#7a0019]',
			compact && 'size-[2.1rem]'
		)}
	>
		<MapPin />
	</div>
	<span class={compact ? 'max-[38rem]:hidden' : undefined}>GopherGo</span>
</div>
