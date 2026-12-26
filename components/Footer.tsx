import type { Dict } from "@/lib/i18n";

export default function Footer({ d }: { d: Dict }) {
  return (
    <footer className="no-print border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-base font-medium text-ink">
            LinguaContracts
          </span>
          <span className="text-xs">{d.footer.tagline}</span>
        </div>
        <div className="text-xs">
          © {new Date().getFullYear()} LinguaContracts. {d.footer.rights}{" "}
          {d.footer.note}
        </div>
      </div>
    </footer>
  );
}
