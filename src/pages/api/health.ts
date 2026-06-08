import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
	try {
		return new Response(
			JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }),
			{
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (err) {
		const message = err instanceof Error ? err.message : 'Unknown internal error';
		return new Response(
			JSON.stringify({ status: 'error', message }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
