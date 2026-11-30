"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/data/types";

/** 지금 보고 있는 페이지를 그대로 다른 언어로 바꿔 연다 */
export default function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const other: Locale = lang === "ko" ? "en" : "ko";
  const target = pathname.replace(/^\/(ko|en)(?=\/|$)/, `/${other}`);

  return (
    <Link
      href={target}
      hrefLang={other}
      className="rounded-full border border-ink/20 px-3 py-1 text-sm font-medium hover:border-ink"
    >
      {label}
    </Link>
  );
}
