declare global {
	namespace App {
		interface Locals {
			player: {
				id: string
				steamIdHash: string
				steamName: string
			} | null
		}
		interface PageData {
			player?: App.Locals['player']
		}
	}
}

export {}
