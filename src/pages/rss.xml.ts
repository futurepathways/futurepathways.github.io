// Feed of every published post, newest first (FPC-231). See src/lib/feed.ts.
import type { APIRoute } from 'astro';
import { feedPosts, feedResponse } from '../lib/feed';
import { site } from '../config/site';

export const GET: APIRoute = async (context) =>
  feedResponse(context, await feedPosts(), {
    title: site.name,
    description: site.tagline,
    selfPath: '/rss.xml',
    homePath: '/',
  });
