<script lang="ts">
	import { CircleUserRound, Search } from '@lucide/svelte';
	import { authClient } from '../../lib/auth.client';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import ReplayLogo from './ReplayLogo.svelte';

	interface Props {
		searchQuery?: string;
		searchBuilding?: Function;
		searchResults?: { name: string; location: any }[];
	}

	let { 
		searchQuery = $bindable(''),
		searchBuilding = $bindable(() => {}),
		searchResults = []
	}: Props = $props();
	let session = authClient.useSession();
	let avatarFailed = $state(false);
	let avatarUrl = $derived(!avatarFailed ? ($session.data?.user.image ?? null) : null);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		open = false;
		if (searchResults.length > 0) {
			searchBuilding(searchResults);
		}
	}

	let open = $state(false);

	function pick(building) {
		searchBuilding([building]);
		open = false;
	}
</script>

<header class="topbar">
	<div class="topbar_inner">
		<div class="brand_box">
			<ReplayLogo compact />
		</div>

		<form class="search_box" onsubmit={handleSubmit}>
			<Search size={25} />
			<Input
				bind:value={searchQuery}
				oninput={() => (open = true)}
				placeholder="Search buildings"
				type="search"
				class="search_input"
			/>
			{#if open && searchQuery && searchResults.length}
				<ul class="search_dropdown">
					{#each searchResults as building}
						<li>
							<button onclick={() => pick(building)}>{building.name}</button>
						</li>	
					{/each}
				</ul>
			{/if}
			{#if searchQuery}
				<Button
					type="button"
					variant="ghost"
					size="icon"
					class="clear_button"
					title="Clear search"
					onclick={() => searchBuilding(searchResults)}
				>
					<Search size={17} />
				</Button>
			{/if}
			<Button variant="ghost" size="icon-lg" href="/profile" class="profile_button" title="Profile">
				{#if avatarUrl}
					<img
						class="avatar_image"
						src={avatarUrl}
						alt="Profile"
						onerror={() => (avatarFailed = true)}
					/>
				{:else}
					<CircleUserRound class="avatar_icon" size={29} strokeWidth={1.8} />
				{/if}
			</Button>
		</form>
	</div>
</header>

<style>
	:global(.topbar) {
		order: -1;
		padding: 1rem;
		background: #e9e6e2;
		color: #211a1c;
	}

	:global(.topbar_inner),
	:global(.search_box) {
		display: flex;
		align-items: center;
	}

	:global(.topbar_inner) {
		gap: 1rem;
	}

	:global(.brand_box),
	:global(.search_box) {
		border: 1px solid #eadfe1;
		border-radius: 1rem;
		background: #fff;
	}

	:global(.search_box) {
		flex: 1;
		gap: 0.5rem;
		padding: 0.75rem;
		color: #7a0019;
	}

	:global(.search_input) {
		min-width: 0;
		flex: 1;
		border: 0;
		background: transparent;
		color: #211a1c;
	}

	:global(.clear_button),
	:global(.profile_button) {
		border-radius: 50%;
		color: #7a0019;
	}

	:global(.profile_button) {
		width: 2.75rem;
		height: 2.75rem;
	}

	:global(.clear_button) {
		background: #f4eef0;
	}

	:global(.avatar_image),
	:global(.avatar_icon) {
		width: 1.75rem;
		height: 1.75rem;
		border: 2px solid #fff;
		border-radius: 50%;
	}
	:global(.search_box) {
    position: relative;
	}

	:global(.search_dropdown) {
		z-index: 2000;
		position: absolute;
		top: 100%;
		left: 0;
		right: 0;
		background: #fff;
		border: 1px solid #ccc;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	:global(.search_dropdown button) {
		display: block;
		width: 100%;
		text-align: left;
		padding: 0.5rem;
	}
</style>
