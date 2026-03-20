import type { Handle } from '@sveltejs/kit'
import { getSession } from '$lib/session'

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.player = getSession(event.cookies)
	return resolve(event)
}
