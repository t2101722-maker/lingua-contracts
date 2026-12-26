import type { Dict } from "@/lib/i18n";

export default function Footer({ d }: { d: Dict }) {
  return (
    <footer className="no-print border-t border-black/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="font-semibold text-neutral-900">LinguaContracts</div>
          <div className="mt-1">{d.footer.tagline}</div>
        </div>
        <div className="text-xs">
          © {new Date().getFullYear()} LinguaContracts. {d.footer.rights} {d.footer.note}
        </div>
      </div>
    </footer>
  );
}
