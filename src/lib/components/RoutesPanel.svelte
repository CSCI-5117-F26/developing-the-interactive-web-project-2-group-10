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

<section
	class="relative order-1 max-h-[min(45vh,25rem)] w-full shrink-0 overflow-y-auto rounded-t-[1.35rem] border-t border-primary/15 bg-white/[.97] p-4 shadow-[0_-0.5rem_1.5rem_rgb(56_30_36_/_15%)] max-[38rem]:max-h-[min(52vh,23rem)] max-[38rem]:rounded-t-[1.15rem] max-[38rem]:px-2.5 max-[38rem]:pt-3.5 max-[38rem]:pb-4"
	aria-labelledby="routes-title"
>
	<div
		class="mx-auto flex w-full max-w-[76rem] items-center justify-between gap-4 pb-3.5 max-[38rem]:flex-col max-[38rem]:items-start max-[38rem]:gap-3"
	>
		<div class="flex min-w-0 items-center gap-2.5">
			<div
				class="grid size-[2.4rem] shrink-0 place-items-center rounded-[.8rem] bg-[#fff0b8] text-primary"
				aria-hidden="true"
			>
				<Route size={20} strokeWidth={2.3} />
			</div>
			<div>
				<h1 id="routes-title" class="m-0 text-[1.05rem] font-extrabold text-[#211a1c]">
					My Routes
				</h1>
			</div>
		</div>

		<div class="flex flex-wrap justify-end gap-2 max-[38rem]:w-full max-[38rem]:justify-between">
			<Button
				type="button"
				variant="outline"
				size="sm"
				class="h-[2.35rem] max-w-40 gap-1.5 rounded-xl border-[#eadfe1] px-2.5 text-[.78rem] font-bold text-primary hover:bg-accent max-[38rem]:flex-1 max-[38rem]:justify-center"
				title="Use my current location"
			>
				<LocateFixed class="size-[18px]" size={18} />
				<span>Current location</span>
			</Button>
			<Button
				variant="default"
				size="sm"
				href="/routes/new"
				class="h-[2.35rem] gap-1.5 rounded-xl border-primary bg-primary px-2.5 text-[.78rem] font-bold text-primary-foreground hover:bg-primary/90 max-[38rem]:flex-1 max-[38rem]:justify-center"
				title="Create a new route"
			>
				<Plus class="size-[18px]" size={18} strokeWidth={2.7} />
				<span>New route</span>
			</Button>
			<Button
				type="button"
				variant="outline"
				size="icon-sm"
				class="size-[2.35rem] rounded-xl border-[#eadfe1] p-0 text-primary hover:bg-accent"
				aria-controls="routes-list"
				aria-expanded={open}
				aria-label={open ? 'Collapse my routes' : 'Expand my routes'}
				title={open ? 'Collapse my routes' : 'Expand my routes'}
				onclick={() => (open = !open)}
			>
				{#if open}
					<ChevronDown class="size-[19px]" size={19} />
				{:else}
					<ChevronUp class="size-[19px]" size={19} />
				{/if}
			</Button>
		</div>
	</div>
	<Separator class="mx-auto w-full max-w-[76rem] bg-[#eee6e7]" />

	{#if open}
		<div id="routes-list" class="mx-auto grid w-full max-w-[76rem] grid-cols-2 gap-2 pt-3">
			{#each routeGroups as routeGroup (routeGroup.title)}
				<Button
					type="button"
					variant="ghost"
					class="min-h-28 min-w-0 items-end justify-start rounded-2xl bg-[#e3c7c8] p-4 text-left text-[#211a1c] hover:bg-[#d9b8ba]"
					aria-label={'Show ' + routeGroup.title + ' routes'}
				>
					<span class="grid min-w-0 gap-0.5">
						<strong class="truncate text-base leading-[1.15] text-[#66595b]">
							{routeGroup.title}
						</strong>
						<small class="truncate text-[.9rem] font-bold text-white">{routeGroup.detail}</small>
					</span>
				</Button>
			{/each}
			<Button
				variant="link"
				href="/routes"
				class="col-span-full justify-center gap-1.5 pt-1 text-[.78rem] font-extrabold text-primary"
			>
				<span>View all routes</span>
				<ArrowRight class="size-[17px]" size={17} />
			</Button>
		</div>
	{/if}
</section>
