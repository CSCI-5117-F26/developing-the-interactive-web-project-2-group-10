<script lang="ts">
	import { ChevronUp } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import {
		Collapsible,
		CollapsibleContent,
		CollapsibleTrigger
	} from '#lib/components/ui/collapsible/index.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		/** Show the legend (Gopher Way mode). The open / folded state is kept while hidden. */
		visible: boolean;
		class?: string;
	}

	let { visible, class: className }: Props = $props();

	// Phones and short screens start folded so the legend does not cover the map.
	const COMPACT_SCREEN = '(max-width: 29.999rem), (max-height: 37.5rem)';
	const id = $props.id();
	let open = $state(false);

	onMount(() => {
		open = !window.matchMedia(COMPACT_SCREEN).matches;
	});
</script>

{#if visible}
	<Collapsible
		bind:open
		class={cn(
			'absolute bottom-6 left-3 z-[500] flex max-w-[calc(100%_-_1.5rem)] flex-col rounded-[1.4rem] border border-primary/15 bg-white/[.95] text-[.85rem] font-bold text-[#211a1c] shadow-[0_0.35rem_1rem_rgb(56_30_36_/_12%)] sm:left-4 sm:max-w-[calc(100%_-_2rem)]',
			open && 'rounded-[.9rem]',
			className
		)}
		role="group"
		aria-label="Gopher Way map legend"
	>
		<CollapsibleContent
			id={id + '-items'}
			class="grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1.5 px-3.5 pt-3 pb-1"
		>
			<span class="h-3.5 w-6 rounded-[.2rem] border border-[#f5a800] bg-[#ffcc33]/45"></span>
			<span>Connected buildings</span>
			<span class="h-3.5 w-6 rounded-[.2rem] border border-[#8f8587] bg-white"></span>
			<span>Indoor hallways</span>
			<span class="h-0 w-6 rounded-full border-t-[.3rem] border-primary"></span>
			<span>Gopher Way route</span>
			<span class="h-0 w-6 rounded-full border-t-[.3rem] border-dashed border-primary"></span>
			<span>Different floor</span>
		</CollapsibleContent>
		<!-- The toggle stays at the bottom, so the same spot opens and closes it. -->
		<CollapsibleTrigger
			class="flex min-h-11 items-center justify-between gap-1.5 rounded-[inherit] bg-transparent px-3.5 pl-4 font-[inherit] font-bold text-primary transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
			aria-expanded={open}
			aria-controls="{id}-items"
			title={open ? 'Hide legend' : 'Show legend'}
		>
			<span>Legend</span>
			<span
				class={cn('grid transition-transform motion-reduce:transition-none', open && 'rotate-180')}
				aria-hidden="true"
			>
				<ChevronUp size={18} strokeWidth={2.5} />
			</span>
		</CollapsibleTrigger>
	</Collapsible>
{/if}
