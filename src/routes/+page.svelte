<script lang="ts">
	import type { PageData } from './$types'

	let { data }: { data: PageData } = $props()
</script>

<div class="hero">
	{#if data.player}
		<p class="welcome">Welcome back, <strong>{data.player.steamName}</strong></p>
		<a href="/account" class="btn">Go to Account</a>
	{:else}
		<h1>Balatro Multiplayer</h1>
		<p>Account management and settings for the Balatro multiplayer mod.</p>
		<a href="/auth/steam" class="btn steam-btn">
			<img src="https://community.akamai.steamstatic.com/public/images/signinthroughsteam/sits_01.png" alt="Sign in through Steam" />
		</a>
	{/if}
</div>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
		padding: 4rem 0;
		text-align: center;
	}

	h1 {
		font-size: 2.5rem;
		color: #c8a84b;
	}

	p {
		color: #888;
		font-size: 1.1rem;
	}

	.welcome strong {
		color: #e0d8c8;
	}

	.btn {
		display: inline-block;
		padding: 0.75rem 2rem;
		background: #c8a84b;
		color: #0f0f13;
		border-radius: 6px;
		font-weight: 600;
		text-decoration: none;
	}

	.btn:hover {
		background: #d4b85a;
		text-decoration: none;
	}

	.steam-btn {
		background: none;
		padding: 0;
	}

	.steam-btn:hover {
		background: none;
		opacity: 0.85;
	}

	.steam-btn img {
		display: block;
	}
</style>
