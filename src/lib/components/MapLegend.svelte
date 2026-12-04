<script lang="ts">
	import { ChevronUp } from '@lucide/svelte';
	import { onMount } from 'svelte';

	interface Props {
		/** Show the legend (Gopher Way mode). The open / folded state is kept while hidden. */
		visible: boolean;
	}

	let { visible }: Props = $props();

	// Phones and short screens start folded so the legend does not cover the map.
	const COMPACT_SCREEN = '(max-width: 29.999rem), (max-height: 37.5rem)';
	const id = $props.id();
	let open = $state(false);

	onMount(() => {
		open = !window.matchMedia(COMPACT_SCREEN).matches;
	});
</script>

{#if visible}
	<div class="legend" class:open role="group" aria-label="Gopher Way map legend">
		<div class="items" id="{id}-items" hidden={!open}>
			<span class="swatch area"></span>
			<span>Connected buildings</span>
			<span class="swatch hallway"></span>
			<span>Indoor hallways</span>
			<span class="swatch line"></span>
			<span>Gopher Way route</span>
			<span class="swatch line dashed"></span>
			<span>Different floor</span>
		</div>
		<!-- The toggle stays at the bottom, so the same spot opens and closes it. -->
		<button
			type="button"
			class="toggle"
			aria-expanded={open}
			aria-controls="{id}-items"
			title={open ? 'Hide legend' : 'Show legend'}
			onclick={() => (open = !open)}
		>
			<span>Legend</span>
			<span class="chevron" aria-hidden="true"><ChevronUp size={18} strokeWidth={2.5} /></span>
		</button>
	</div>
{/if}

<style>
	/* Phone first: lines up with the map's zoom buttons, clear of the attribution. */
	.legend {
		position: absolute;
		z-index: 500;
		bottom: 1.5rem;
		left: 0.75rem;
		display: flex;
		max-width: calc(100% - 1.5rem);
		flex-direction: column;
		border: 1px solid rgb(122 0 25 / 15%);
		border-radius: 1.4rem;
		color: #211a1c;
		background: rgb(255 255 255 / 95%);
		box-shadow: 0 0.35rem 1rem rgb(56 30 36 / 12%);
		font-size: 0.85rem;
		font-weight: 700;
	}

	.legend.open {
		border-radius: 0.9rem;
	}

	.items {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: 0.45rem 0.65rem;
		padding: 0.75rem 0.85rem 0.25rem;
	}

	.items[hidden] {
		display: none;
	}

	.swatch {
		width: 1.6rem;
	}

	.area,
	.hallway {
		height: 0.85rem;
		border: 1px solid #f5a800;
		border-radius: 0.2rem;
		background: rgb(255 204 51 / 45%);
	}

	.hallway {
		border-color: #8f8587;
		background: #fff;
	}

	.line {
		border-top: 0.3rem solid #7a0019;
		border-radius: 999px;
	}

	.dashed {
		border-top-style: dashed;
	}

	.toggle {
		display: flex;
		min-height: 2.75rem;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
		padding: 0 0.7rem 0 0.95rem;
		border: 0;
		border-radius: inherit;
		color: #7a0019;
		background: transparent;
		cursor: pointer;
		font: inherit;
		font-weight: 750;
		touch-action: manipulation;
		-webkit-tap-highlight-color: transparent;
	}

	.toggle:focus-visible {
		outline: 2px solid rgb(122 0 25 / 75%);
		outline-offset: 2px;
	}

	.chevron {
		display: grid;
		transition: transform 160ms ease;
	}

	.open .chevron {
		transform: rotate(180deg);
	}

	@media (hover: hover) {
		.toggle:hover {
			color: #520011;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.chevron {
			transition: none;
		}
	}

	/* Same spacing as the map's own controls on larger screens. */
	@media (min-width: 30rem) {
		.legend {
			left: 1rem;
			max-width: calc(100% - 2rem);
		}
	}
</style>
