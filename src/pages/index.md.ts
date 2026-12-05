import type { APIRoute } from 'astro';
import { fullMarkdown } from '../lib/markdown';

export const GET: APIRoute = () =>
  new Response(fullMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
