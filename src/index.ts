
interface Env {
 	TURSO_URL: string
	TURSO_TOKEN: string 
}
/*
 * .dev.vars:
 * TURSO_URL=https://name.aws-eu-west-1.turso.io
 * TURSO_TOKEN=eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...
 */

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url)

		if ((url.pathname === "/" || url.pathname === '') && request.method === "GET") {
			const t = Date.now()
			const res = await fetch(`${env.TURSO_URL}/v2/pipeline`, {
				body: JSON.stringify({
					requests: [
						{ stmt: { sql: "SELECT 1" }, type: "execute" },
						{ type: "close" },
					],
				}), 
				headers: {
					Authorization: `Bearer ${env.TURSO_TOKEN}`, 
					"Content-Type": "application/json",
				},
				method: "POST",
			}) 

			const data = await res.json()

			return Response.json({ data, headers: Object.fromEntries(res.headers.entries()), time: Date.now() - t }, { headers: { "Content-Type": "application/json" } })
		}

		return new Response(null, { status: 200 }) 
	},
}
