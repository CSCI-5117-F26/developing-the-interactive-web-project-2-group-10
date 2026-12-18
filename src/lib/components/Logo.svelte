<script lang="ts">
	import { MapPin } from '@lucide/svelte';
	import { cn } from '#lib/utils.js';

	interface Props {
		class?: string;
		compact?: boolean;
	}

	let { class: className, compact = false }: Props = $props();
</script>

<div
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
