<script lang="ts">
	import { ArrowRight, ChevronDown, ChevronUp, LocateFixed, Plus, Route } from '@lucide/svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';

	export interface RouteGroup {
		title: string;
		detail: string;
	}

	interface Props {
		open?: boolean;
		routeGroups: RouteGroup[];
	}

	let { open = $bindable(false), routeGroups }: Props = $props();
</script>

<section class="routes_panel">
	<div class="panel_header">
		<div class="panel_heading">
			<div class="panel_icon"><Route size={20} strokeWidth={2.3} /></div>
			<h1 id="routes-title" class="panel_title">My Routes</h1>
		</div>

		<div class="panel_actions">
			<Button type="button" variant="outline" size="sm" class="current_button" title="Use my current location">
				<LocateFixed size={18} />
				<span>Current location</span>
			</Button>
			<Button variant="default" size="sm" href="/routes/new" class="new_button" title="Create a new route">
				<Plus size={18} strokeWidth={2.7} />
				<span>New route</span>
			</Button>
			<Button type="button" variant="outline" size="icon-sm" class="toggle_button" title={open ? 'Collapse my routes' : 'Expand my routes'} onclick={() => (open = !open)}>
				{#if open}
					<ChevronDown size={19} />
				{:else}
					<ChevronUp size={19} />
				{/if}
			</Button>
		</div>
	</div>

	<Separator class="panel_separator" />

	{#if open}
		<div id="routes-list" class="panel_list">
			{#each routeGroups as routeGroup (routeGroup.title)}
				<Button type="button" variant="ghost" class="route_card">
					<span class="route_text">
						<strong class="route_title">{routeGroup.title}</strong>
						<small class="route_detail">{routeGroup.detail}</small>
					</span>
				</Button>
			{/each}
			<Button variant="link" href="/routes" class="view_all">
				<span>View all routes</span>
				<ArrowRight size={17} />
			</Button>
		</div>
	{/if}
</section>

<style>
	:global(.routes_panel) {
		border: 1px solid #eadfe1;
		border-radius: 1rem;
		background: #fff;
		color: #211a1c;
	}

	:global(.panel_icon) {
		border-radius: 0.5rem;
		background: #fff0b8;
		color: #7a0019;
	}

	:global(.panel_title),
	:global(.route_title) {
		color: #211a1c;
	}

	:global(.current_button),
	:global(.toggle_button),
	:global(.view_all) {
		color: #7a0019;
	}

	:global(.current_button),
	:global(.new_button),
	:global(.toggle_button),
	:global(.route_card) {
		border-radius: 0.5rem;
	}

	:global(.new_button) {
		border-color: #7a0019;
		background: #7a0019;
		color: #fff;
	}

	:global(.route_card) {
		background: #e3c7c8;
		color: #211a1c;
	}

	:global(.route_detail) {
		color: #fff;
	}

	:global(.panel_separator) {
		background: #eee6e7;
	}
</style>
