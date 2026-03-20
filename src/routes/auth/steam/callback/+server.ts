import { redirect, error } from '@sveltejs/kit'
import { eq } from 'drizzle-orm'
import { verifySteamCallback } from '$lib/steam'
import { hashProviderId } from '$lib/hash'
import { createSession } from '$lib/session'
import { db, schema } from '$lib/db'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = async ({ url, cookies }) => {
	const steamId = await verifySteamCallback(url)
	if (!steamId) {
		error(400, 'Steam login verification failed')
	}

	const steamIdHash = hashProviderId(steamId)

	// Find or create the player record
	let player = await db.query.players.findFirst({
		where: eq(schema.players.steamIdHash, steamIdHash),
	})

	if (!player) {
		// New player — create a minimal record. The steam name isn't available
		// via OpenID (only the ID is), so we use a placeholder until the game
		// client authenticates and sets it properly.
		const [created] = await db
			.insert(schema.players)
			.values({ steamIdHash, steamName: `Player_${steamIdHash.slice(0, 8)}` })
			.returning()
		player = created
	}

	createSession(
		{ id: player.id, steamIdHash, steamName: player.steamName },
		cookies,
	)

	redirect(302, '/account')
}
