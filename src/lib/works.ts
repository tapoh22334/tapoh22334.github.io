// 作品のデータを順に並べて返す。トップ・まとめのページ・作品のページは、ここから作る。
import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"works">;

export async function allWorks(): Promise<Work[]> {
  const ws = await getCollection("works");
  return ws.sort((a, b) => a.data.order - b.data.order);
}
