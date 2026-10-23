"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Solid bar that always holds its own space (body is padded by --header-h), so it never covers page content. */
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = window.__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-out-expo",
          open ? "bg-transparent" : "bg-ivory shadow-[0_1px_0_rgba(31,42,34,0.1)]",
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href="/" aria-label="Kalapa — home" className="relative z-10 shrink-0" onClick={() => setOpen(false)}>
            <Image
              src={open ? "/brand/logo-light.png" : "/brand/logo.png"}
              alt="Kalapa"
              width={847}
              height={254}
              preload
              className="h-9 w-auto md:h-11"
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-7">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                    className="relative py-2 text-[0.9375rem] font-medium tracking-[0.16em] whitespace-nowrap text-ink-soft uppercase transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:text-ink hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-1">
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener"
              aria-label="Chat with us on WhatsApp"
              className={clsx(
                "hidden size-12 place-items-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:bg-ink/5",
                !open && "sm:grid",
              )}
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <div className={clsx(open && "hidden")}>
              <Button href={site.bookingUrl} variant="gold" icon={false} className="max-sm:px-5">
                <span className="sm:hidden">Book</span>
                <span className="max-sm:hidden">Book now</span>
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={clsx(
                "grid size-12 cursor-pointer place-items-center rounded-full border transition-colors duration-300 xl:hidden",
                open ? "border-ivory/40 text-ivory hover:bg-ivory/10" : "border-ink/20 text-ink hover:bg-ink/5",
              )}
            >
              {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-jungle text-ivory xl:hidden"
            data-lenis-prevent
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pt-[calc(var(--header-h)+1rem)] pb-8">
              <ul className="flex flex-col">
                {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.25 + i * 0.045, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-3 font-display text-[clamp(2.25rem,8vw,4rem)] leading-none font-light transition-colors hover:text-sun"
                    >
                      {item.label}
                      <span className="label text-ivory/40">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x flex flex-wrap items-center justify-between gap-4 pb-8">
              <Button href={site.bookingUrl} variant="gold">
                Book direct
              </Button>
              <div className="flex gap-1">
                {[
                  { href: site.whatsapp.href, Icon: WhatsAppIcon, label: "WhatsApp" },
                  { href: site.social.instagram, Icon: InstagramIcon, label: "Instagram" },
                  { href: site.social.facebook, Icon: FacebookIcon, label: "Facebook" },
                  { href: site.social.tiktok, Icon: TikTokIcon, label: "TikTok" },
                ].map(({ href, Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="grid size-12 place-items-center rounded-full border border-ivory/20 hover:bg-ivory/10">
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
