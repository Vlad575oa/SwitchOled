import { buildYmlFeedResponse } from "@/lib/yandexFeed";

export const dynamic = "force-dynamic";

// Consoles only (no games): Switch OLED, Switch Lite and PS5, picked by category.
const CONSOLE_CATEGORY_SLUGS = ["nintendo-switch-oled", "nintendo-switch-lite", "ps5"];

export async function GET() {
  return buildYmlFeedResponse({ category: { slug: { in: CONSOLE_CATEGORY_SLUGS } } });
}
