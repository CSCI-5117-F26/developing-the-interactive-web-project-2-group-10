<script lang="ts">
	import { Route, X, ChevronLeft, Plus, Pencil } from '@lucide/svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	let routeGroups = $state([]);


	async function loadRoutes() {
        const response = await fetch(`/api/route`, {
            method: 'GET',
        });
        
        const result = await response.json();
        routeGroups = result.results;
    }

	async function deleteRoute(id) {
        await fetch('/api/route', {
            method: 'DELETE',
            body: JSON.stringify({
                id: id,
            }),
        });

        await loadRoutes();
    }

    onMount(() => {
        loadRoutes();
    })
</script>

<section class="routes_panel">
	<div class="panel_header">
		<div class="panel_heading">
			<div class="panel_icon"><Route size={20} strokeWidth={2.3} /></div>
			<h1 id="routes-title" class="panel_title">My Routes</h1>
            <div class="back" onclick={() => {window.location.href='/'}}><ChevronLeft size={20} strokeWidth={2.3} /></div>
		</div>

        <div class="panel_actions">
			<Button variant="default" size="sm" href="/routes/new" class="new_button" title="Create a new route">
				<Plus size={18} strokeWidth={2.7} />
				<span>New route</span>
			</Button>
		</div>
	</div>

	<Separator class="panel_separator" />

    <div id="routes-list" class="panel_list">
        {#each routeGroups as routeGroup (routeGroup._id)}
            <div class="grid" onclick={() => goto(`/?route=${routeGroup._id}`)}>
            <Button type="button" variant="ghost" class="route_card">
                <div class="edit" onclick={() => {event?.stopPropagation(); window.location.href='/routes/new?edit=' + routeGroup._id}}>
                    <Pencil size={20} strokeWidth={2.3} />
                </div>
                <div class="delete" onclick={() => {event?.stopPropagation(); deleteRoute(routeGroup._id)}}>
                    <X size={20} strokeWidth={2.3} />
                </div>
                <span class="route_text">
                    <strong class="route_title">{routeGroup.name}</strong>
                </span>
            </Button>
            </div>
        {/each}
    </div>
</section>

<style>
    :global(body) {
        background: #fff;
    }

	.routes_panel {
		display: flex;
		width: 100%;
		max-height: min(100vh, 25rem);
		flex-shrink: 0;
		flex-direction: column;
		overflow-y: auto;
		background: #fff;
		color: #211a1c;
        border: none;
	}

	:global(.panel_header) {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding-bottom: 0.875rem;
	}

	:global(.panel_heading) {
		display: flex;
		min-width: 0;
		align-items: center;
		gap: 0.625rem;
	}

	:global(.panel_icon) {
		display: grid;
		width: 2.4rem;
		height: 2.4rem;
		flex-shrink: 0;
		place-items: center;
		border-radius: 0.5rem;
		background: #fff0b8;
		color: #7a0019;
	}

	:global(.panel_title) {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 800;
		color: #211a1c;
	}

	:global(.panel_actions) {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.5rem;
	}

	:global(.panel_separator) {
		width: 100%;
		background: #eee6e7;
	}

	:global(.panel_list) {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.5rem;
		padding-top: 0.75rem;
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
		min-width: 0;
		min-height: 7rem;
		align-items: flex-end;
		justify-content: flex-start;
		padding: 1rem;
		text-align: left;
		background: #e3c7c8;
		color: #211a1c;
        position: relative;
	}

	:global(.route_text) {
		display: grid;
		min-width: 0;
		gap: 0.125rem;
	}

	:global(.route_title),
	:global(.route_detail) {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	:global(.route_title) {
		color: #66595b;
	}

	:global(.route_detail) {
		color: #fff;
	}

	:global(.view_all) {
		grid-column: 1 / -1;
		justify-content: center;
		gap: 0.375rem;
		padding-top: 0.25rem;
	}

    :global(.delete) {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
    }

    :global(.edit) {
        position: absolute;
        top: 0.5rem;
        right: 2rem;
    }

    :global(.back) {
        position: absolute;
        right: 0.8rem;
    }

	@media (max-width: 38rem) {
		:global(.routes_panel) {
			max-height: min(52vh, 23rem);
			padding: 0.875rem 0.625rem 1rem;
		}

		:global(.panel_header) {
			align-items: flex-start;
			flex-direction: column;
			gap: 0.75rem;
		}

		:global(.panel_actions) {
			width: 100%;
			justify-content: space-between;
		}

		:global(.current_button),
		:global(.new_button) {
			flex: 1;
			justify-content: center;
		}
	}
</style>
