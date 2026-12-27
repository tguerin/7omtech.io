import { renderMarkdown } from "@/lib/markdown";

export async function Markdown({ source }: { source: string }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: await renderMarkdown(source) }} />;
}
