import jwt from 'jsonwebtoken'
import { SESSION_SECRET } from '$env/static/private'
import type { Cookies } from '@sveltejs/kit'

const COOKIE_NAME = 'bmp_session'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

interface SessionData {
	id: string
	steamIdHash: string
	steamName: string
}

export function createSession(data: SessionData, cookies: Cookies): void {
	const token = jwt.sign(data, SESSION_SECRET, { expiresIn: '7d' })
	cookies.set(COOKIE_NAME, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
		maxAge: COOKIE_MAX_AGE,
	})
}

export function getSession(cookies: Cookies): SessionData | null {
	const token = cookies.get(COOKIE_NAME)
	if (!token) return null
	try {
		return jwt.verify(token, SESSION_SECRET) as SessionData
	} catch {
		return null
	}
}

export function clearSession(cookies: Cookies): void {
	cookies.delete(COOKIE_NAME, { path: '/' })
}
