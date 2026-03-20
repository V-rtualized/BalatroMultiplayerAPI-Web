import { redirect } from '@sveltejs/kit'
import { clearSession } from '$lib/session'
import type { RequestHandler } from './$types'

export const POST: RequestHandler = ({ cookies }) => {
	clearSession(cookies)
	redirect(302, '/')
}
