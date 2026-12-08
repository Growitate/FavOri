import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle, ArrowUpRight, MapPin, BadgeCheck, Instagram, Facebook } from 'lucide-react';
import { SITE } from '../data/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-surface woven-texture-light relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-14 pb-16 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              aria-label={`${SITE.brandName} Home`}
              className="group inline-block rounded-2xl bg-white p-1.5 shadow-md transition-transform duration-300 hover:scale-[1.02] overflow-hidden"
            >
              <img
                src="/images/logo.jpeg"
                alt="FavOri Expo — Carpet Manufacturer, Crafting Luxury Under Every Step"
                width={450}
                height={450}
                loading="lazy"
                decoding="async"
                className="h-28 sm:h-32 w-28 sm:w-32 object-contain"
              />
            </Link>
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.18em] font-medium text-cream/70">
                Carpet Manufacturer · {SITE.tagline}
              </p>
              <p className="text-cream/85 text-sm sm:text-base leading-relaxed max-w-[44ch]">
                {SITE.closingTagline} {SITE.descriptor}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-cream/12 hover:bg-terracotta text-surface px-5 py-2.5 text-sm font-medium transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 bg-cream/8 px-3.5 py-2 text-xs font-medium tracking-wide text-cream">
                <BadgeCheck className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                <span>{SITE.certification}</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FavOri Expo on Instagram"
                className="group inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 hover:bg-terracotta hover:border-terracotta text-surface px-4 py-2 text-xs font-medium transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Instagram</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FavOri Expo on Facebook"
                className="group inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 hover:bg-terracotta hover:border-terracotta text-surface px-4 py-2 text-xs font-medium transition-colors duration-300"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>Facebook</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.18em] text-cream/65 font-medium">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SITE.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-cream/85 hover:text-terracotta transition-colors inline-flex items-center gap-1.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products?category=Custom+Designed"
                  className="text-cream/85 hover:text-terracotta transition-colors"
                >
                  Custom Orders
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.18em] text-cream/65 font-medium">
              Contact &amp; Inquiries
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 text-cream/90 hover:text-terracotta transition-colors"
                >
                  <Mail className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.telHref}
                  className="inline-flex items-center gap-2.5 text-cream/90 hover:text-terracotta transition-colors"
                >
                  <Phone className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.telSecondaryHref}
                  className="inline-flex items-center gap-2.5 text-cream/90 hover:text-terracotta transition-colors"
                >
                  <Phone className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>{SITE.phoneSecondaryDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream/90 hover:text-terracotta transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {SITE.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-cream/85 hover:text-terracotta transition-colors leading-relaxed"
                >
                  <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-1" aria-hidden="true" />
                  <span>{SITE.address.full}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 space-y-3 text-xs text-cream/65">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-cream/75">
            <span className="font-medium text-cream">{SITE.certification}</span>
            <span aria-hidden="true" className="text-cream/30">·</span>
            <span>GSTIN: {SITE.credentials.gstin}</span>
            <span aria-hidden="true" className="text-cream/30">·</span>
            <span>PAN: {SITE.credentials.pan}</span>
            <span aria-hidden="true" className="text-cream/30">·</span>
            <span>IEC: {SITE.credentials.iec}</span>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p>&copy; {year} {SITE.brandName}. Handmade Carpet Manufacturing &amp; Bulk Exports.</p>
            <p className="font-brand font-bold tracking-[-0.01em] text-sm text-cream/85">
              {SITE.wordmark}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-cream/12 text-center text-xs text-cream/70 tracking-[0.03em]">
          Built by{' '}
          <a
            href="https://growitate.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold uppercase tracking-[0.08em] text-surface hover:text-terracotta underline underline-offset-4 decoration-terracotta/70 hover:decoration-terracotta transition-colors"
          >
            <strong>GROWITATE</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
