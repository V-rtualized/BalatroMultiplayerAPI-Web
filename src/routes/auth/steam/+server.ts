import { redirect } from '@sveltejs/kit'
import { PUBLIC_BASE_URL } from '$env/static/public'
import { getSteamLoginUrl } from '$lib/steam'
import type { RequestHandler } from './$types'

export const GET: RequestHandler = () => {
	const returnTo = `${PUBLIC_BASE_URL}/auth/steam/callback`
	redirect(302, getSteamLoginUrl(returnTo))
}
