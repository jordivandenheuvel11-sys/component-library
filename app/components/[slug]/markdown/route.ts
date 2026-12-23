import { getItem } from "@/lib/catalog";
import { itemMarkdown } from "@/components/docs/item-page";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item || item.kind !== "component") return new Response("Not found", { status: 404 });
  return new Response(itemMarkdown(item), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
