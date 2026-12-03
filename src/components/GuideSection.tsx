import type { L10n, Locale } from "@/data/types";
import { getDictionary } from "@/i18n/dictionaries";

/** 구장·팀 페이지의 한 섹션. 내용이 없으면 "준비 중"으로 표시한다 */
export default function GuideSection({
  id,
  title,
  body,
  lang,
  note,
  children,
}: {
  id: string;
  title: string;
  body: L10n | null | undefined;
  lang: Locale;
  note?: string;
  children?: React.ReactNode;
}) {
  const t = getDictionary(lang);
  return (
    <section id={id} className="scroll-mt-6 border-t border-line py-6">
      <h2 className="text-xl font-bold">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      {body ? (
        <div className="mt-3 max-w-prose whitespace-pre-line">{body[lang]}</div>
      ) : (
        <p className="mt-3 text-muted">
          <span className="mr-2 inline-block rounded-sm bg-ink/5 px-2 py-0.5 text-sm font-medium text-ink">
            {t.status.pending}
          </span>
          {t.status.pendingBody}
        </p>
      )}
      {children}
    </section>
  );
}
