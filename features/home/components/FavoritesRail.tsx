"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export interface FavoriteItem {
  id: number;
  name: string;
  fullName: string;
  href: string;
  image: string;
  price: number;
  badge: string | null;
}

// Horizontal rail of product tiles: 4:3 card image on top, name and price below.
export function FavoritesRail({ items }: { items: FavoriteItem[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const tile = el.firstElementChild as HTMLElement | null;
    const step = tile ? tile.offsetWidth + 12 : el.clientWidth / 2;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    const left = dir === 1
      ? (atEnd ? 0 : el.scrollLeft + step)
      : (atStart ? el.scrollWidth : el.scrollLeft - step);
    el.scrollTo({ left, behavior: "smooth" });
  };

  const arrow = "hidden lg:flex absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-lg bg-black/10 hover:bg-black/20 backdrop-blur items-center justify-center text-white transition-colors";

  return (
    <div className="relative mt-3">
      <div ref={ref} className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            title={item.fullName}
            className="group shrink-0 snap-start w-[calc(50%-6px)] lg:w-[calc(25%-9px)] flex flex-col rounded-3xl bg-surface-tile p-2 lg:p-3"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={item.image}
                alt={item.fullName}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>

            <span className="mt-2.5 lg:mt-3 px-1 lg:px-2 text-[12px] lg:text-[15px] leading-snug font-medium text-black">
              {item.name}
            </span>

            <div className="mt-auto pt-2.5 lg:pt-3 px-1 lg:px-2 pb-1 flex items-center justify-between gap-2">
              <span className="rounded-lg bg-white px-2.5 lg:px-3 py-1.5 text-[13px] lg:text-[16px] font-semibold text-black whitespace-nowrap">
                {formatPrice(item.price)}
              </span>
              {item.badge && (
                <span className="rounded-md bg-black px-2 lg:px-2.5 py-1 text-[11px] lg:text-[13px] font-medium text-white whitespace-nowrap">
                  {item.badge}
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {items.length > 4 && (
        <>
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Предыдущие товары" className={`${arrow} left-6`}>
            <ChevronLeft size={22} />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Ещё товары" className={`${arrow} right-6`}>
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </div>
  );
}
