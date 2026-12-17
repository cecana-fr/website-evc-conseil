import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const articles = await getCollection('articles');
  const routes = ['/', '/services/', '/contact/', '/ressources/', ...articles.map(({ id }) => `/${id}/`), '/mentions-legales/', '/confidentialite/'];
  const urls = routes.map((route) => `<url><loc>${new URL(route, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
