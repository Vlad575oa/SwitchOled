import { buildYmlFeedResponse } from "@/lib/yandexFeed";

export const dynamic = "force-dynamic";

// Only offers that can be bought right now — for Yandex Direct product campaigns.
export async function GET() {
  return buildYmlFeedResponse({ inStock: true });
}
