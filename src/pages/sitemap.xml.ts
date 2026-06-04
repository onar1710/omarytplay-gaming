import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

const SITE = 'https://www.omarytplay.com';

const toIsoDate = (d: Date | undefined): string => {
	const date = d ?? new Date();
	return date.toISOString().slice(0, 10);
};

const escapeXml = (value: string): string =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

const urlTag = (loc: string, lastmod: string, changefreq: 'weekly' | 'monthly', priority: string): string => {
	return `\n<url>\n<loc>${escapeXml(loc)}</loc>\n<lastmod>${escapeXml(lastmod)}</lastmod>\n<changefreq>${changefreq}</changefreq>\n<priority>${priority}</priority>\n</url>`;
};

export const GET: APIRoute = async () => {
	const resenasRaw = (await getCollection('resenas')) as Array<CollectionEntry<'resenas'> | undefined | null>;
	const tutorialesRaw = (await getCollection('tutoriales')) as Array<CollectionEntry<'tutoriales'> | undefined | null>;
	const comparativasRaw = (await getCollection('comparativas')) as Array<CollectionEntry<'comparativas'> | undefined | null>;
	const lanzamientosRaw = (await getCollection('lanzamientos')) as Array<CollectionEntry<'lanzamientos'> | undefined | null>;
	const noticiasRaw = (await getCollection('noticias')) as Array<CollectionEntry<'noticias'> | undefined | null>;

	const resenas = resenasRaw.filter((e): e is CollectionEntry<'resenas'> => Boolean(e?.data));
	const tutoriales = tutorialesRaw.filter((e): e is CollectionEntry<'tutoriales'> => Boolean(e?.data));
	const comparativas = comparativasRaw.filter((e): e is CollectionEntry<'comparativas'> => Boolean(e?.data));
	const lanzamientos = lanzamientosRaw.filter((e): e is CollectionEntry<'lanzamientos'> => Boolean(e?.data));
	const noticias = noticiasRaw.filter((e): e is CollectionEntry<'noticias'> => Boolean(e?.data));

	const allEntries: Array<{ loc: string; pubDate?: Date }> = [
		...resenas.map((e) => ({ loc: `${SITE}/resenas/${e.slug}/`, pubDate: e.data.pubDate })),
		...tutoriales.map((e) => ({ loc: `${SITE}/tutoriales/${e.slug}/`, pubDate: e.data.pubDate })),
		...comparativas.map((e) => ({ loc: `${SITE}/comparativas/${e.slug}/`, pubDate: e.data.pubDate })),
		...lanzamientos.map((e) => ({ loc: `${SITE}/lanzamientos/${e.slug}/`, pubDate: e.data.pubDate })),
		...noticias.map((e) => ({ loc: `${SITE}/noticias/${e.slug}/`, pubDate: e.data.pubDate }))
	];

	const latest = allEntries
		.map((x) => (x.pubDate ? x.pubDate.getTime() : 0))
		.reduce((max, v) => (v > max ? v : max), 0);
	const lastmodGlobal = toIsoDate(latest ? new Date(latest) : new Date());

	let xml = '<?xml version="1.0" encoding="UTF-8"?>';
	xml += '\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

	xml += urlTag(`${SITE}/`, lastmodGlobal, 'weekly', '1.0');

	xml += urlTag(`${SITE}/resenas/`, lastmodGlobal, 'weekly', '0.6');
	xml += urlTag(`${SITE}/tutoriales/`, lastmodGlobal, 'weekly', '0.6');
	xml += urlTag(`${SITE}/comparativas/`, lastmodGlobal, 'weekly', '0.6');
	xml += urlTag(`${SITE}/lanzamientos/`, lastmodGlobal, 'weekly', '0.6');
	xml += urlTag(`${SITE}/noticias/`, lastmodGlobal, 'weekly', '0.6');

	for (const entry of allEntries) {
		xml += urlTag(entry.loc, toIsoDate(entry.pubDate), 'monthly', '0.9');
	}

	xml += '\n</urlset>\n';

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
