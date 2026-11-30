import type { Locale } from "@/data/types";
import { getDictionary } from "@/i18n/dictionaries";

export default function VerifiedNote({ date, lang }: { date: string | null; lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <p className="text-sm text-muted">
      {date ? (
        <>
          {t.status.verified}: <span className="tabular">{date}</span>
        </>
      ) : (
        t.status.notVerified
      )}
    </p>
  );
}
