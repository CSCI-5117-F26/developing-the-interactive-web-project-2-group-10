<script lang="ts">
	import { ArrowLeft, Heart, LogOut, UserRound } from '@lucide/svelte';
	import { authClient } from '../../lib/auth.client';

	let avatarFailed = $state(false);
	let isLoggingOut = $state(false);

	const profile = {
		username: 'Peter Parker',
		followers: 128,
		posts: [
			{ title: 'Campus morning', likes: 24 },
			{ title: 'A walk through campus', likes: 42 },
			{ title: 'Study spot', likes: 18 },
			{ title: 'Golden hour', likes: 36 },
			{ title: 'Weekend on campus', likes: 31 },
			{ title: 'Late afternoon', likes: 27 }
		]
	};

	let session = authClient.useSession();
	let displayName = $derived($session.data?.user.name ?? profile.username);
	let avatarUrl = $derived(!avatarFailed ? ($session.data?.user.image ?? null) : null);

	const logout = async () => {
		isLoggingOut = true;
		await authClient.signOut();
		window.location.href = '/login';
	};
</script>

<svelte:head>
	<title>GopherGo | Profile</title>
	<meta name="description" content="View a GopherGo profile and campus videos." />
</svelte:head>

<div class="profile-shell">
	<a class="back-link" href="/" aria-label="Back to homepage" title="Back to homepage">
		<ArrowLeft size={25} strokeWidth={1.8} aria-hidden="true" />
	</a>

	<main class="profile-page">
		<section class="profile-header" aria-labelledby="profile-title">
			<div class="avatar-wrap">
				<div class="avatar" aria-label={`${displayName}'s profile picture`}>
					{#if avatarUrl}
						<img
							src={avatarUrl}
							alt={`${displayName}'s profile`}
							onerror={() => (avatarFailed = true)}
						/>
					{:else}
						<UserRound size={82} strokeWidth={1.4} aria-hidden="true" />
					{/if}
				</div>
			</div>

			<h1 id="profile-title">{displayName}</h1>
			<p class="profile-stats" aria-label="Profile statistics">
				<span>{profile.followers}</span> followers
				<span class="stat-divider" aria-hidden="true">|</span>
				<span>{profile.posts.length}</span> videos
			</p>
		</section>

		<section class="video-section" aria-labelledby="video-heading">
			<div class="section-heading">
				<h2 id="video-heading">Videos</h2>
				<span>{profile.posts.length}</span>
			</div>

			<div class="video-grid">
				{#each profile.posts as post}
					<a class="video-card" href="/routes" aria-label={`Open ${post.title}`}>
						<div class="video-thumbnail">
							<span class="video-label">{post.title}</span>
							<span class="like-count">
								<Heart size={16} strokeWidth={2.2} fill="currentColor" aria-hidden="true" />
								{post.likes}
							</span>
						</div>
					</a>
				{/each}
			</div>
		</section>

		<div class="logout-wrap">
			<button class="logout-button" type="button" disabled={isLoggingOut} onclick={logout}>
				<LogOut size={18} strokeWidth={2} aria-hidden="true" />
				{isLoggingOut ? 'Logging out...' : 'Log out'}
			</button>
		</div>
	</main>
</div>

<style>
	:global(html) {
		background: #e9e6e2;
	}

	:global(body) {
		margin: 0;
	}

	.profile-shell {
		position: relative;
		min-height: 100dvh;
		background: #e9e6e2;
		color: #211a1c;
	}

	.back-link {
		position: absolute;
		top: 1.25rem;
		left: 1.25rem;
		display: flex;
		width: 2.75rem;
		height: 2.75rem;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(122 0 25 / 15%);
		border-radius: 0.9rem;
		background: rgb(255 255 255 / 96%);
		color: #7a0019;
		box-shadow: 0 0.5rem 1.5rem rgb(56 30 36 / 16%);
		transition:
			background 160ms ease,
			transform 160ms ease;
	}

	.back-link:hover,
	.back-link:focus-visible {
		background: #ffde7a;
		outline: none;
		transform: translateY(-2px);
	}

	.profile-page {
		box-sizing: border-box;
		max-width: 76rem;
		margin: 0 auto;
		padding: clamp(2rem, 5vw, 4.5rem) 1.5rem 3.5rem;
	}

	.profile-header {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}

	.avatar-wrap {
		position: relative;
		margin-bottom: 1.35rem;
	}

	.avatar {
		display: grid;
		width: 9.5rem;
		height: 9.5rem;
		place-items: center;
		border: 0.45rem solid #ffffff;
		border-radius: 50%;
		background: linear-gradient(145deg, #e3c7c8, #7a0019);
		color: #ffffff;
		box-shadow: 0 0.75rem 1.8rem rgb(56 30 36 / 18%);
	}

	.avatar img {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
	}

	.profile-header h1 {
		margin: 0;
		font-size: clamp(1.8rem, 4vw, 2.45rem);
		font-weight: 750;
		letter-spacing: -0.035em;
	}

	.logout-wrap {
		display: flex;
		justify-content: center;
		margin-top: 3.5rem;
	}

	.logout-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		min-width: 9rem;
		padding: 0.7rem 1.25rem;
		border: 1px solid #7a0019;
		border-radius: 999px;
		background: transparent;
		color: #7a0019;
		font: inherit;
		font-size: 0.95rem;
		font-weight: 700;
		cursor: pointer;
		transition:
			background 160ms ease,
			color 160ms ease,
			transform 160ms ease;
	}

	.logout-button:hover:not(:disabled),
	.logout-button:focus-visible:not(:disabled) {
		background: #7a0019;
		color: #ffffff;
		outline: none;
		transform: translateY(-2px);
	}

	.logout-button:disabled {
		cursor: wait;
		opacity: 0.65;
	}

	.profile-stats {
		margin: 0.65rem 0 1.35rem;
		color: #66595b;
		font-size: 0.98rem;
	}

	.profile-stats span:first-child,
	.profile-stats span:nth-last-child(1) {
		color: #211a1c;
		font-weight: 700;
	}

	.stat-divider {
		margin: 0 0.55rem;
		color: #b2a5a7;
	}

	.video-section {
		margin: clamp(2.5rem, 6vw, 4rem) auto 0;
		max-width: 66rem;
	}

	.section-heading {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		margin-bottom: 1.15rem;
	}

	.section-heading h2 {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 750;
	}

	.section-heading span {
		color: #66595b;
		font-size: 0.9rem;
	}

	.video-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.video-card {
		min-width: 0;
		color: inherit;
		text-decoration: none;
	}

	.video-thumbnail {
		position: relative;
		aspect-ratio: 1 / 1;
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		overflow: hidden;
		padding: 0.9rem;
		border-radius: 0.9rem;
		background: #e5e5e5;
		box-shadow: 0 0.5rem 1.5rem rgb(56 30 36 / 12%);
		transition:
			transform 180ms ease,
			box-shadow 180ms ease;
	}

	.video-card:hover .video-thumbnail,
	.video-card:focus-visible .video-thumbnail {
		box-shadow: 0 0.8rem 1.8rem rgb(56 30 36 / 22%);
		transform: translateY(-4px);
	}

	.video-label,
	.like-count {
		position: relative;
		z-index: 1;
		color: #66595b;
		font-size: 0.86rem;
		font-weight: 700;
	}

	.video-label {
		max-width: 70%;
	}

	.like-count {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
	}

	@media (max-width: 42rem) {
		.back-link {
			top: 0.75rem;
			left: 0.75rem;
		}

		.profile-page {
			padding: 4.75rem 1rem 3rem;
		}

		.video-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.9rem;
		}
	}

	@media (max-width: 25rem) {
		.video-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
