import roles from '../data/roles.json';

// Every public route, without trailing slash (same form as the navigation and canonical links).
const routes = [
  '/', '/projet-2027', '/faq', '/kit', '/kit/reflexion', '/guides', '/mes-usages',
  '/quiz', '/quiz/comportements', '/quiz/sante', '/quiz/ecologie', '/quiz/tout',
  ...roles.map((game: { slug: string }) => `/kit/roles/${game.slug}`),
];

export function GET({ site }: { site: URL }) {
  const urls = routes.map(route => `  <url><loc>${new URL(route, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
