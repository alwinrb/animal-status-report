import type { APIRoute } from 'astro';
import { reportsRssResponse } from '../lib/rss';

export const GET: APIRoute = async () => reportsRssResponse('en');
