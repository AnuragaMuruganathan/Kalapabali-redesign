import Link from "next/link";
import { nav, site } from "@/content/site";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "@/components/ui/BrandIcons";

const social = [
  { href: site.social.instagram, Icon: InstagramIcon, label: "Instagram" },
  { href: site.social.facebook, Icon: FacebookIcon, label: "Facebook" },
  { href: site.social.tiktok, Icon: TikTokIcon, label: "TikTok" },
];

export function Footer() {
  const a = site.address;
  return (
    <footer className="grain overflow-hidden bg-teak text-ivory">
      <div className="container-x grid grid-cols-2 gap-x-4 gap-y-6 py-8 max-md:text-base md:gap-8 md:py-10 xl:grid-cols-[1.25fr_0.9fr_1fr_1.45fr]">
        <div className="max-md:col-span-2">
          <p className="font-display text-[clamp(2rem,3vw,3.25rem)] leading-[0.95] font-light">
            Stay where the
            <br />
            <span className="text-sun">jungle breathes.</span>
          </p>
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener"
            className="mt-4 inline-flex h-12 items-center md:mt-5 rounded-full bg-gold px-7 text-[0.875rem] font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:bg-sun"
          >
            Book your stay
          </a>
        </div>

        <address className="not-italic">
          <h2 className="label mb-3 text-ivory/50">Visit</h2>
          <p className="leading-snug">
            {a.street}
            <br />
            {a.locality} {a.postalCode}, {a.region}
            <br />
            {a.country}
          </p>
          <a href={site.mapsUrl} target="_blank" rel="noopener" className="hit mt-3 inline-block border-b border-ivory/30 text-sun hover:border-sun">
            Get directions
          </a>
        </address>

        <div>
          <h2 className="label mb-3 text-ivory/50">Talk to us</h2>
          <ul className="space-y-3 leading-snug">
            <li>
              <a href={site.phone.href} className="hit hover:text-sun">{site.phone.label}</a>
            </li>
            <li>
              <a href={site.whatsapp.href} target="_blank" rel="noopener" className="hit hover:text-sun">
                WhatsApp {site.whatsapp.label}
              </a>
            </li>
            <li>
              <a href={site.email.href} className="hit hover:text-sun">{site.email.label}</a>
            </li>
          </ul>
          <div className="mt-4 flex gap-1">
            {social.map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="grid size-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:border-sun hover:text-sun">
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="max-md:col-span-2">
          <h2 className="label mb-3 text-ivory/50">Explore</h2>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-3 leading-snug">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hit hover:text-sun">{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/site-plan" className="hit hover:text-sun">Site plan</Link>
            </li>
            <li>
              <a href={site.videoUrl} target="_blank" rel="noopener" className="hit hover:text-sun">Video</a>
            </li>
            <li>
              <a href={site.blogUrl} target="_blank" rel="noopener" className="hit hover:text-sun">Journal</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-sm leading-tight text-ivory/60">
          <p>© 2026 {site.name}</p>
          <a href={site.termsUrl} target="_blank" rel="noopener" className="hit hover:text-ivory">Terms &amp; conditions</a>
        </div>
      </div>
    </footer>
  );
}
