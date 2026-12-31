import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  if (!site) return new Response(null, { status: 404 });

  const [projects, services] = await Promise.all([
    getCollection('projects'),
    getCollection('services'),
  ]);
  const paths = [
    '/', '/proyectos/', '/servicios/', '/sobre-mi/', '/lab/', '/contacto/',
    ...projects.map(({ id }) => `/proyectos/${id}/`),
    ...services.map(({ id }) => `/servicios/${id}/`),
  ];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
