import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLockup } from '../../assets/BrandLockup';
import { InstagramGlyph } from '../../assets/InstagramGlyph';
import { locationLine, siteConfig } from '../../config/siteConfig';
import { mainNavigation } from '../../data/navigation';
import { services } from '../../data/services';

const placeholderClass = 'italic text-mist/70';

function FooterHeading({ children }: { children: string }) {
  return <h2 className="eyebrow mb-6 font-sans text-[0.68rem] tracking-[0.22em] text-mist">{children}</h2>;
}

export function Footer() {
  const { contact, location, socials, pocMetadata } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-editorial pt-20 md:pt-24 lg:pt-28">
        <div className="grid gap-14 border-b hairline-dark pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <BrandLockup tone="dark" />
            <p className="mt-8 max-w-sm text-[0.95rem] font-light leading-[1.8] text-mist">
              A modular kitchen and interior design studio in {location.city}, shaping residential and commercial
              spaces around function, proportion and carefully chosen materials.
            </p>
            <Link
              to="/contact"
              className="group mt-8 inline-flex min-h-[44px] items-center gap-3 border-b border-bronze/60 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:border-bronze hover:text-bronze"
            >
              Book a Consultation
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <FooterHeading>Studio</FooterHeading>
            <ul className="space-y-1">
              {mainNavigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[40px] items-center text-[0.95rem] text-ivory/85 transition-colors hover:text-bronze"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="space-y-1">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="inline-flex min-h-[40px] items-center text-[0.95rem] text-ivory/85 transition-colors hover:text-bronze"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-5 text-[0.95rem]">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" strokeWidth={1.5} className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                <span>
                  <span className="block text-ivory/85">{locationLine}, {location.country}</span>
                  {!location.isAddressConfirmed && (
                    <span className={`mt-1 block text-sm ${placeholderClass}`}>{location.addressPlaceholder}</span>
                  )}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" strokeWidth={1.5} className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                {contact.phoneHref ? (
                  <a href={contact.phoneHref} className="text-ivory/85 transition-colors hover:text-bronze">
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span className={placeholderClass}>{contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" strokeWidth={1.5} className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                {contact.emailHref ? (
                  <a href={contact.emailHref} className="break-all text-ivory/85 transition-colors hover:text-bronze">
                    {contact.emailDisplay}
                  </a>
                ) : (
                  <span className={placeholderClass}>{contact.emailDisplay}</span>
                )}
              </li>
              <li>
                <a
                  href={socials.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-ivory/85 transition-colors hover:text-bronze"
                >
                  <InstagramGlyph className="mt-1 h-4 w-4 shrink-0 text-bronze" />
                  {socials.instagramHandle}
                  <span className="sr-only"> on Instagram (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </address>
        </div>

        {pocMetadata.isConceptDemo && (
          <div className="grid gap-4 border-b hairline-dark py-10 lg:grid-cols-12 lg:gap-10">
            <p className="eyebrow text-[0.64rem] text-bronze lg:col-span-4">{pocMetadata.disclaimerShort}</p>
            <p className="text-[0.85rem] font-light leading-[1.8] text-mist lg:col-span-8">{pocMetadata.disclaimerFull}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 pb-28 pt-8 text-[0.75rem] text-mist sm:flex-row sm:items-center sm:justify-between lg:pb-10">
          <p>
            © {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em]">{locationLine} · India</p>
        </div>
      </div>
    </footer>
  );
}
