"use client";

import { ReactNode } from "react";

const MAX_WEB_URL = "https://max.ru/u/f9LHodD0cOJQaSenuFWGazoHqG8RNEoO3xSyNKPTXj1s3tyqlHkFoF5UzUo";
// Такую же ссылку использует кнопка «Отправить сообщение» на max.ru/u/… (iOS и Android)
const MAX_DEEPLINK = "max://max.ru/u/f9LHodD0cOJQaSenuFWGazoHqG8RNEoO3xSyNKPTXj1s3tyqlHkFoF5UzUo";

interface MaxContactLinkProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export function MaxContactLink({ children, className, title }: MaxContactLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof navigator === "undefined") return;
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    if (!isIOS && !isAndroid) return;

    e.preventDefault();

    window.location.href = MAX_DEEPLINK;

    // Если приложение не открылось — открываем веб через 1.5 сек
    setTimeout(() => {
      window.location.href = MAX_WEB_URL;
    }, 1500);
  };

  return (
    <a
      href={MAX_WEB_URL}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      title={title}
    >
      {children}
    </a>
  );
}
