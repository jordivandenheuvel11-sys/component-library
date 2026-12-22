import { notFound } from "next/navigation";
import { ItemPage } from "@/components/docs/item-page";
import { getItem, itemsByKind } from "@/lib/catalog";

export function generateStaticParams() {
  return itemsByKind("component").map((item) => ({ slug: item.id }));
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item || item.kind !== "component") notFound();
  return <ItemPage item={item} />;
}
