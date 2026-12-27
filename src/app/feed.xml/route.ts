import { site } from "@/data/site";
import { renderMarkdown } from "@/lib/markdown";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const items = await Promise.all(
    getPosts().slice(0, 10).map(async (post) => {
      const url = `${site.url}/devlogs/${post.slug}/`;
      // Old posts keep their old id, or feed readers would show them all as new.
      const guid = post.legacyUrl ? site.url + post.legacyUrl : url;
      const html = (await renderMarkdown(post.body)).replace(/(src|href)="\//g, `$1="${site.url}/`);
      return `<item>
<title>${escape(post.title)}</title>
<link>${url}</link>
<guid isPermaLink="${post.legacyUrl ? "false" : "true"}">${guid}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
${post.tags.map((tag) => `<category>${escape(tag)}</category>`).join("")}
<description>${escape(html)}</description>
</item>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escape(site.name)}</title>
<description>${escape(site.description)}</description>
<link>${site.url}/</link>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
