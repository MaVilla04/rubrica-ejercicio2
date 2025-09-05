import { file } from 'astro/loaders';
import {z, defineCollection } from 'astro:content';

const noticias = defineCollection({
    loader: file('src/data/noticias.json'),
    schema: z.object({
        titulo: z.string(),
        imagen: z.string(),
        fecha: z.string(),
        resumen: z.string(),
        enlace: z.string()
    })
})

export const collections = {noticias}