<script lang="ts">
	import { CircleUserRound, Search, X } from '@lucide/svelte';
	import { authClient } from '../../lib/auth.client';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import Logo from './Logo.svelte';

	interface Props {
		searchQuery?: string;
	}

	let { searchQuery = $bindable('') }: Props = $props();
	let session = authClient.useSession();
	let avatarFailed = $state(false);
	let avatarUrl = $derived(!avatarFailed ? ($session.data?.user.image ?? null) : null);
</script>

<header
	class="relative z-[700] order-[-1] w-full shrink-0 bg-[#e9e6e2] px-4 py-3.5 max-[38rem]:px-2.5 max-[38rem]:py-2.5"
	aria-label="GopherGo navigation"
>
	<div
		class="mx-auto grid w-full max-w-[76rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-3 max-[38rem]:gap-2"
	>
		<div
			class="flex h-12 min-h-12 items-center rounded-2xl border border-primary/15 bg-white/[.96] px-2.5 shadow-[0_0.5rem_1.5rem_rgb(56_30_36_/_16%)] max-[38rem]:w-[3.25rem] max-[38rem]:justify-center max-[38rem]:px-0"
		>
			<Logo compact />
		</div>

		<form
			class="flex min-h-[3.25rem] min-w-0 items-center gap-2.5 rounded-2xl bg-white/[.96] px-3.5 text-primary shadow-[0_0.5rem_1.5rem_rgb(56_30_36_/_16%)] focus-within:ring-2 focus-within:ring-accent max-[38rem]:gap-2 max-[38rem]:px-3"
			onsubmit={(event) => event.preventDefault()}
		>
			<Search class="size-[25px]" size={25} strokeWidth={1.8} aria-hidden="true" />
			<Input
				bind:value={searchQuery}
				aria-label="Search buildings and locations"
				placeholder="Search buildings, locations, or routes"
				type="search"
				class="h-auto min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 py-0 text-[.95rem] text-[#211a1c] shadow-none outline-none placeholder:text-[#8d8083] focus-visible:border-0 focus-visible:ring-0 max-[38rem]:text-[.82rem] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
			/>
			{#if searchQuery}
				<Button
					type="button"
					variant="ghost"
					size="icon"
					class="size-7 shrink-0 rounded-full bg-[#f4eef0] p-0 text-primary hover:bg-accent"
					aria-label="Clear search"
					title="Clear search"
					onclick={() => (searchQuery = '')}
				>
					<X class="size-[17px]" size={17} />
				</Button>
			{/if}
			<Button
				variant="ghost"
				size="icon-lg"
				href="/profile"
				class="size-11 shrink-0 rounded-full p-0 text-primary hover:bg-accent"
				aria-label="Open profile"
				title="Profile"
			>
				{#if avatarUrl}
					<img
						class="size-[29px] rounded-full border-2 border-white object-cover shadow-[0_0_0_1px_rgb(122_0_25_/_24%),0_1px_3px_rgb(0_0_0_/_18%)]"
						src={avatarUrl}
						alt="Profile"
						onerror={() => (avatarFailed = true)}
					/>
				{:else}
					<CircleUserRound
						class="size-[29px] rounded-full border-2 border-white p-0.5 ring-1 ring-primary/25"
						size={29}
						strokeWidth={1.8}
					/>
				{/if}
			</Button>
		</form>
	</div>
</header>
