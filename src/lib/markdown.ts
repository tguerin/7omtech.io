import "server-only";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

/** Removes the Kramdown-only syntax left in the posts written for Jekyll. */
const stripKramdown = (source: string) =>
  source.replace(/^\{:.*\}[ \t]*$/gm, "").replace(/(\]\([^)\n]*\))\{:[^}\n]*\}/g, "$1");

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // Posts embed videos and iframes. Content is ours, so raw HTML is trusted.
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypePrettyCode, { theme: "vesper", keepBackground: false, defaultLang: "text" })
  .use(rehypeStringify);

export async function renderMarkdown(source: string): Promise<string> {
  return String(await processor.process(stripKramdown(source)));
}
