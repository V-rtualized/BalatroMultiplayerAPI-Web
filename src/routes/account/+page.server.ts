import { redirect, fail } from '@sveltejs/kit'
import { eq } from 'drizzle-orm'
import { db, schema } from '$lib/db'
import type { PageServerLoad, Actions } from './$types'

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.player) redirect(302, '/')

	const player = await db.query.players.findFirst({
		where: eq(schema.players.id, locals.player.id),
	})

	if (!player) redirect(302, '/')

	return {
		player: {
			steamName: player.steamName,
			discordUsername: player.discordUsername,
			useDiscordName: player.useDiscordName,
			preferredJoker: player.preferredJoker,
			discordLinked: player.discordIdHash != null,
			chatEnabled: player.chatEnabled,
			chatBlocked: player.chatBlocked,
			createdAt: player.createdAt.toISOString(),
		},
	}
}

export const actions: Actions = {
	setDisplayName: async ({ request, locals }) => {
		if (!locals.player) return fail(401, { error: 'Not logged in' })

		const data = await request.formData()
		const useDiscordName = data.get('useDiscordName') === 'true'

		const player = await db.query.players.findFirst({
			where: eq(schema.players.id, locals.player.id),
		})

		if (!player) return fail(404, { error: 'Player not found' })
		if (useDiscordName && !player.discordIdHash) {
			return fail(400, { error: 'Discord account not linked' })
		}

		await db
			.update(schema.players)
			.set({ useDiscordName, updatedAt: new Date() })
			.where(eq(schema.players.id, locals.player.id))

		return { success: true }
	},

	deleteAccount: async ({ locals, cookies }) => {
		if (!locals.player) return fail(401, { error: 'Not logged in' })

		const playerId = locals.player.id
		const steamIdHash = locals.player.steamIdHash
		const shortHash = steamIdHash.slice(0, 8)

		// Pseudonymize flagged chat messages before deleting the player record
		await db
			.update(schema.chatLogs)
			.set({ playerId: `deleted_user_${shortHash}` })
			.where(eq(schema.chatLogs.playerId, playerId))

		// Delete the player — refresh tokens cascade automatically
		await db.delete(schema.players).where(eq(schema.players.id, playerId))

		const { clearSession } = await import('$lib/session')
		clearSession(cookies)

		redirect(302, '/?deleted=1')
	},
}
