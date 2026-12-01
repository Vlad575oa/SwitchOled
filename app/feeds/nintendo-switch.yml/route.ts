import { buildYmlFeedResponse } from "@/lib/yandexFeed";

export const dynamic = "force-dynamic";

// Every Nintendo Switch OLED/Lite console is picked by category, so new products join automatically.
const NINTENDO_SWITCH_CATEGORY_SLUGS = ["nintendo-switch-oled", "nintendo-switch-lite"];

// Every visible game (including subcategories of /catalog/games) joins the feed automatically.
const GAMES_CATEGORY_SLUG = "games";

export async function GET() {
  return buildYmlFeedResponse({
    OR: [
      { category: { slug: { in: NINTENDO_SWITCH_CATEGORY_SLUGS } } },
      {
        category: {
          OR: [{ slug: GAMES_CATEGORY_SLUG }, { parent: { slug: GAMES_CATEGORY_SLUG } }],
        },
      },
    ],
  });
}
