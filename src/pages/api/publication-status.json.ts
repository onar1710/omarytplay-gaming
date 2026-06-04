import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
	const collections = ['noticias', 'resenas', 'tutoriales', 'comparativas', 'lanzamientos'];
	const slugs: string[] = [];

	for (const collection of collections) {
		try {
			const entries = await getCollection(collection as 'noticias' | 'resenas' | 'tutoriales' | 'comparativas' | 'lanzamientos');
			for (const entry of entries) {
				console.log('Artículo:', entry.slug, 'draft:', entry.data.draft);
				// Incluir si draft NO es true (false o undefined)
				if (entry.data.draft !== true) {
					slugs.push(entry.slug);
				}
			}
		} catch (e) {
			console.error('Error en colección:', collection, e);
		}
	}

	console.log('Slugs finales:', slugs);
	return new Response(JSON.stringify({ slugs }), {
		headers: { 'Content-Type': 'application/json' }
	});
};
