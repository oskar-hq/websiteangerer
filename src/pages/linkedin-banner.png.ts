import type { APIRoute } from 'astro';
import { linkedinBanner } from '../lib/share';

/** LinkedIn-Banner (3168 × 792, doppelte Auflösung von 1584 × 396) – wird beim Build erzeugt */
export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await linkedinBanner()), { headers: { 'Content-Type': 'image/png' } });
