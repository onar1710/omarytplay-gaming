import { visit } from 'unist-util-visit';
import type { Root, Link, Text } from 'mdast';
import { getCollection } from 'astro:content';

export async function internalLinksRemarkPlugin() {
	// Obtener todos los slugs de artículos publicados
	const publishedSlugs = new Set<string>();
	const collections = ['noticias', 'resenas', 'tutoriales', 'comparativas', 'lanzamientos'];

	for (const collection of collections) {
		try {
			const entries = await getCollection(collection as 'noticias' | 'resenas' | 'tutoriales' | 'comparativas' | 'lanzamientos');
			for (const entry of entries) {
				if (entry.data.draft !== true) {
					publishedSlugs.add(entry.slug);
				}
			}
		} catch (e) {
			// Ignorar errores
		}
	}

	return function transformer(tree: Root) {
		visit(tree, 'link', (node: Link, index, parent) => {
			const url = node.url;
			
			// Detectar si es un enlace interno a nuestro sitio
			if (url.startsWith('/') && !url.startsWith('//')) {
				// Extraer el slug del enlace (última parte de la URL)
				const slugMatch = url.match(/\/([^/]+)\/?$/);
				
				if (slugMatch) {
					const slug = slugMatch[1];
					
					// Verificar si el slug existe en los artículos publicados
					if (!publishedSlugs.has(slug) && typeof index === 'number' && parent) {
						// Si no está publicado o no existe, reemplazar el enlace con texto plano
						const textNode: Text = {
							type: 'text',
							value: node.children[0]?.type === 'text' ? node.children[0].value : url
						};
						parent.children[index] = textNode;
					}
				}
			}
		});
	};
}
