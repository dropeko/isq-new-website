"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import IsqLogo from "@/components/ui/IsqLogo";
import { clsx } from "clsx";

/**
 * Header institucional ISQ Brasil — "upperbar" persistente (não um ícone no
 * vazio): faixa utilitária (TIC + idiomas + Trabalhe Conosco) sobre a barra
 * principal (logo encarnado + navegação + CTA). Ao rolar, a faixa utilitária
 * recolhe e a barra ganha fundo quase-sólido (sem backdrop-blur — blur em
 * header fixo re-borra o fundo a cada frame = trava). Marca real: tinta neutra,
 * vermelho ISQ como accent, tipografia DIN-like (display) e Calibri-like (corpo).
 */

const NAV = [
  { href: "#solucoes", key: "solutions" },
  { href: "#servicos", key: "services" },
  { href: "#insights", key: "insights" },
  { href: "#sobre", key: "about" },
  { href: "#contato", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o scroll do body enquanto o menu mobile está aberto.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Faixa utilitária — recolhe ao rolar */}
      <div
        className={clsx(
          "hidden overflow-hidden border-b border-isq-ink/10 bg-isq-white transition-[max-height,opacity] duration-300 lg:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
        )}
      >
        <div className="mx-auto flex h-9 max-w-[110rem] items-center justify-between px-[var(--container-px)] text-[11px] uppercase tracking-[0.18em] text-isq-ink/55">
          <span>Testing · Inspection · Certification</span>
          <div className="flex items-center gap-5">
            <a
              href="#trabalhe-conosco"
              className="transition-colors hover:text-isq-red"
            >
              {t("workWithUs")}
            </a>
            <span aria-hidden className="h-3 w-px bg-isq-ink/20" />
            <div className="flex items-center gap-2.5">
              {routing.locales.map((loc) => (
                <Link
                  key={loc}
                  href={pathname}
                  locale={loc}
                  className={clsx(
                    "transition-colors hover:text-isq-red",
                    loc === locale ? "text-isq-red" : "text-isq-ink/50",
                  )}
                >
                  {loc.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Barra principal */}
      <div
        className={clsx(
          "border-b transition-colors duration-300",
          scrolled || open
            ? "border-isq-ink/10 bg-isq-white/95"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[110rem] items-center justify-between px-[var(--container-px)]">
          <Link
            href="/"
            aria-label="ISQ Brasil"
            className="flex items-center gap-2.5"
          >
            <IsqLogo className="h-9 w-9 text-isq-red" />
            <span className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-isq-ink">
              Brasil
            </span>
          </Link>

          <nav
            aria-label="primária"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="font-display text-[13px] uppercase tracking-[0.14em] text-isq-ink/75 transition-colors hover:text-isq-red"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contato"
              className="hidden items-center gap-2 rounded-full bg-isq-red px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-isq-red-deep sm:inline-flex"
            >
              {t("contact")}
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={t("menu")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-isq-ink/15 text-isq-ink transition-colors hover:border-isq-ink/40 lg:hidden"
            >
              {open ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d="M4 4l10 10M14 4L4 14" />
                </svg>
              ) : (
                <span className="block h-px w-5 bg-current shadow-[0_-5px_0_currentColor,0_5px_0_currentColor]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div id="mobile-menu" className={clsx("lg:hidden", open ? "block" : "hidden")}>
        <div className="border-b border-isq-ink/10 bg-isq-white px-[var(--container-px)] py-5">
          <nav aria-label="primária (mobile)" className="flex flex-col">
            {NAV.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-isq-ink/5 py-3 font-display text-sm uppercase tracking-[0.14em] text-isq-ink/80 transition-colors hover:text-isq-red"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-isq-red px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-isq-red-deep"
          >
            {t("contact")}
          </a>
          <div className="mt-5 flex items-center gap-4 text-[11px] uppercase tracking-[0.18em]">
            {routing.locales.map((loc) => (
              <Link
                key={loc}
                href={pathname}
                locale={loc}
                onClick={() => setOpen(false)}
                className={clsx(
                  "transition-colors hover:text-isq-red",
                  loc === locale ? "text-isq-red" : "text-isq-ink/50",
                )}
              >
                {loc.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
