// One feed per section, e.g. /careers/rss.xml (FPC-231). Same posts as the section page:
// main category or extra category. See src/lib/feed.ts.
import type { APIRoute, GetStaticPaths } from 'astro';
import { feedPosts, sectionFeed } from '../../lib/feed';
import { categories, type CategoryKey } from '../../config/site';

export const getStaticPaths: GetStaticPaths = () =>
  categories.map((c) => ({ params: { category: c.key } }));

export const GET: APIRoute = async (context) =>
  sectionFeed(context, await feedPosts(), context.params.category as CategoryKey);
