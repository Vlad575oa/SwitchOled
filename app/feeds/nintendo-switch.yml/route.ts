import { buildYmlFeedResponse } from "@/lib/yandexFeed";

export const dynamic = "force-dynamic";

// Nintendo consoles only (Switch OLED and Switch Lite), picked by category so new products join automatically.
const NINTENDO_SWITCH_CATEGORY_SLUGS = ["nintendo-switch-oled", "nintendo-switch-lite"];

export async function GET() {
  return buildYmlFeedResponse({ category: { slug: { in: NINTENDO_SWITCH_CATEGORY_SLUGS } } });
}
