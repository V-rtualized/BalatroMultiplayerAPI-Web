<script lang="ts">
	import { enhance } from '$app/forms'
	import type { PageData, ActionData } from './$types'

	let { data, form }: { data: PageData; form: ActionData } = $props()

	let showDeleteConfirm = $state(false)
</script>

<svelte:head>
	<title>Account — Balatro Multiplayer</title>
</svelte:head>

<h1>Account</h1>

{#if form?.error}
	<div class="alert error">{form.error}</div>
{/if}
{#if form?.success}
	<div class="alert success">Settings saved.</div>
{/if}

<section>
	<h2>Profile</h2>
	<dl>
		<dt>Steam name</dt>
		<dd>{data.player.steamName}</dd>

		<dt>Display name</dt>
		<dd>{data.player.useDiscordName ? data.player.discordUsername : data.player.steamName}</dd>

		<dt>Preferred joker</dt>
		<dd><code>{data.player.preferredJoker}</code></dd>

		<dt>Member since</dt>
		<dd>{new Date(data.player.createdAt).toLocaleDateString()}</dd>
	</dl>
</section>

<section>
	<h2>Display name</h2>
	<p class="hint">Choose which name other players see in lobbies.</p>

	{#if data.player.discordLinked}
		<form method="POST" action="?/setDisplayName" use:enhance>
			<label class="radio">
				<input
					type="radio"
					name="useDiscordName"
					value="false"
					checked={!data.player.useDiscordName}
				/>
				Steam name — <strong>{data.player.steamName}</strong>
			</label>
			<label class="radio">
				<input
					type="radio"
					name="useDiscordName"
					value="true"
					checked={data.player.useDiscordName}
				/>
				Discord name — <strong>{data.player.discordUsername}</strong>
			</label>
			<button type="submit" class="btn">Save</button>
		</form>
	{:else}
		<p class="hint">
			Link your Discord account in-game to use your Discord name here.
		</p>
	{/if}
</section>

<section>
	<h2>Chat</h2>
	<dl>
		<dt>Status</dt>
		<dd>
			{#if data.player.chatBlocked}
				<span class="badge blocked">Blocked</span>
				<span class="hint">Chat was permanently disabled on this account during age verification.</span>
			{:else if data.player.chatEnabled}
				<span class="badge enabled">Enabled</span>
			{:else}
				<span class="badge disabled">Not enabled</span>
				<span class="hint">Enable chat in-game via Account Settings.</span>
			{/if}
		</dd>
	</dl>
</section>

<section class="danger-zone">
	<h2>Danger zone</h2>

	{#if !showDeleteConfirm}
		<p class="hint">
			Deleting your account removes your profile and game history. Flagged moderation
			records are pseudonymized but retained as required by law.
		</p>
		<button class="btn danger" onclick={() => (showDeleteConfirm = true)}>
			Delete account
		</button>
	{:else}
		<p class="confirm-text">
			Are you sure? This cannot be undone.
		</p>
		<div class="confirm-actions">
			<form method="POST" action="?/deleteAccount" use:enhance>
				<button type="submit" class="btn danger">Yes, delete my account</button>
			</form>
			<button class="btn secondary" onclick={() => (showDeleteConfirm = false)}>
				Cancel
			</button>
		</div>
	{/if}
</section>

<style>
	h1 {
		font-size: 1.8rem;
		color: #c8a84b;
		margin-bottom: 2rem;
	}

	h2 {
		font-size: 1.1rem;
		color: #c8a84b;
		margin-bottom: 0.75rem;
	}

	section {
		background: #16161d;
		border: 1px solid #2a2a38;
		border-radius: 8px;
		padding: 1.5rem;
		margin-bottom: 1.5rem;
	}

	dl {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: 0.5rem 1.5rem;
	}

	dt {
		color: #888;
		font-size: 0.85rem;
	}

	dd {
		color: #e0d8c8;
	}

	code {
		background: #0f0f13;
		padding: 0.1rem 0.4rem;
		border-radius: 4px;
		font-size: 0.85rem;
	}

	.hint {
		color: #666;
		font-size: 0.85rem;
		margin-bottom: 0.75rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.radio {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		cursor: pointer;
		color: #c0b890;
	}

	.btn {
		display: inline-block;
		padding: 0.5rem 1.25rem;
		background: #c8a84b;
		color: #0f0f13;
		border: none;
		border-radius: 6px;
		font-weight: 600;
		cursor: pointer;
		font-size: 0.9rem;
		font-family: inherit;
		margin-top: 0.5rem;
		align-self: flex-start;
	}

	.btn:hover {
		background: #d4b85a;
	}

	.btn.danger {
		background: #8b2020;
		color: #e0d8c8;
	}

	.btn.danger:hover {
		background: #a02828;
	}

	.btn.secondary {
		background: #2a2a38;
		color: #e0d8c8;
	}

	.btn.secondary:hover {
		background: #333344;
	}

	.badge {
		display: inline-block;
		padding: 0.2rem 0.6rem;
		border-radius: 4px;
		font-size: 0.8rem;
		font-weight: 600;
		margin-right: 0.5rem;
	}

	.badge.enabled { background: #1a3a1a; color: #5cb85c; }
	.badge.disabled { background: #2a2a1a; color: #888; }
	.badge.blocked  { background: #3a1a1a; color: #c85c5c; }

	.danger-zone {
		border-color: #3a2020;
	}

	.confirm-text {
		color: #c85c5c;
		margin-bottom: 1rem;
	}

	.confirm-actions {
		display: flex;
		gap: 0.75rem;
		align-items: center;
	}

	.alert {
		padding: 0.75rem 1rem;
		border-radius: 6px;
		margin-bottom: 1.5rem;
		font-size: 0.9rem;
	}

	.alert.error   { background: #3a1a1a; color: #c85c5c; border: 1px solid #5a2020; }
	.alert.success { background: #1a3a1a; color: #5cb85c; border: 1px solid #205a20; }
</style>
