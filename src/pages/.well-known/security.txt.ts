import type { APIRoute } from 'astro';
import { contact, site } from '../../config/site';

// RFC 9116. Renew `Expires` before it passes (keep it under one year ahead).
const EXPIRES = '2027-11-30T23:00:00.000Z';

export const GET: APIRoute = () =>
  new Response(
    [
      `Contact: mailto:${contact.email}`,
      `Expires: ${EXPIRES}`,
      'Preferred-Languages: en, de',
      `Canonical: ${site.url}/.well-known/security.txt`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
