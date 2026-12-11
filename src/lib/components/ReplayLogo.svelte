<script lang="ts">
	import { MapPin } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';
	import { driver } from 'driver.js';
	import 'driver.js/dist/driver.css';
	import { onMount } from 'svelte';

	interface Props {
		class?: string;
		compact?: boolean;
	}

	let { class: className, compact = false }: Props = $props();

	const SEEN_KEY = 'seen-pdf-export';

	function showFeatureAnnouncement() {
		const driverObj = driver({
			onDestroyed: () => localStorage.setItem(SEEN_KEY, '2')
		});

		driverObj.highlight({
			element: '.layer-controls button',
			popover: {
				title: 'New: export to PDF',
				description: 'Download any report as a PDF.',
				showButtons: ['close']
			}
		});
		driverObj.highlight({
			element: '.layer-controls button',
			popover: {
				title: 'New: export to PDF',
				description: 'Download any report as a PDF.',
				showButtons: ['close']
			}
		});
	}

	function replayFeatureAnnouncement() {
		localStorage.removeItem(SEEN_KEY);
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
