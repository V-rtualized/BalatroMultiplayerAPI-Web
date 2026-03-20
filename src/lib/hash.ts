import { createHash } from 'node:crypto'
import { PLAYER_ID_SALT } from '$env/static/private'

/** Must produce identical output to the API server's hashProviderId. */
export function hashProviderId(rawId: string): string {
	return createHash('sha256').update(rawId + PLAYER_ID_SALT).digest('hex')
}
