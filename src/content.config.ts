import { defineCollection, z } from 'astro:content';

const baseSchema = z.object({
	title: z.string(),
	description: z.string().optional(),
	pubDate: z.date().optional(),
	category: z.string().optional(),
	tags: z.array(z.string()).optional(),
	productType: z.string().optional(),
	reviewsCount: z.number().int().nonnegative().optional(),
	heroImage: z.string().optional(),
	author: z.string().optional(),
	draft: z.boolean().optional(),
	specs: z
		.array(
			z.object({
				label: z.string(),
				value: z.string()
			})
		)
		.optional()
});

const resenas = defineCollection({
	type: 'content',
	schema: baseSchema
});

const tutoriales = defineCollection({
	type: 'content',
	schema: baseSchema
});

const comparativas = defineCollection({
	type: 'content',
	schema: baseSchema
});

const lanzamientos = defineCollection({
	type: 'content',
	schema: baseSchema
});

const noticias = defineCollection({
	type: 'content',
	schema: baseSchema
});

export const collections = {
	resenas,
	tutoriales,
	comparativas,
	lanzamientos,
	noticias
};
