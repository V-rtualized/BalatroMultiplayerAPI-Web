/**
 * Steam OpenID 2.0 authentication.
 * Different from the game client's ticket-based auth — this is the standard
 * browser redirect flow used by web applications.
 */

const STEAM_OPENID_URL = 'https://steamcommunity.com/openid/login'

export function getSteamLoginUrl(returnTo: string): string {
	const realm = new URL(returnTo).origin
	const params = new URLSearchParams({
		'openid.ns': 'http://specs.openid.net/auth/2.0',
		'openid.mode': 'checkid_setup',
		'openid.return_to': returnTo,
		'openid.realm': realm,
		'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
		'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
	})
	return `${STEAM_OPENID_URL}?${params}`
}

/**
 * Verifies a Steam OpenID callback by re-submitting the signed params to Steam.
 * Returns the raw Steam ID (64-bit string) on success, null on failure.
 */
export async function verifySteamCallback(callbackUrl: URL): Promise<string | null> {
	const params = new URLSearchParams(callbackUrl.searchParams)

	if (params.get('openid.mode') !== 'id_res') return null

	// Re-submit to Steam with check_authentication to verify the signature
	params.set('openid.mode', 'check_authentication')

	const res = await fetch(STEAM_OPENID_URL, {
		method: 'POST',
		headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		body: params.toString(),
	})

	if (!res.ok) return null

	const text = await res.text()
	if (!text.includes('is_valid:true')) return null

	// Extract the 64-bit Steam ID from the claimed_id URL:
	// https://steamcommunity.com/openid/id/{steamId}
	const claimedId = callbackUrl.searchParams.get('openid.claimed_id') ?? ''
	const match = claimedId.match(/\/openid\/id\/(\d+)$/)
	return match?.[1] ?? null
}
