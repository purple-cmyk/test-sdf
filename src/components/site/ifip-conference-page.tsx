import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CalendarDays, FileText, MapPin } from "lucide-react";
import { CinematicGallery } from "./gallery";
import { sponsors } from "./data";
import { REGISTRATION_URL } from "./registration";
import ifipLogo from "@/logo/logo_ifip.jpg";
import fourN6PublicationsLogo from "@/assets/conference/4N6-publications-logo.jpeg";
import fourN6NewsLogo from "@/assets/conference/4N6-news-logo.png";
import idefenceLogo from "@/assets/conference/iDefence-logo.jpeg";
import cyethackLogo from "@/logo/cyethack-logo.png";
import forensicCybertechLogo from "@/logo/forensic-cybertech.jpg";
import ggsqrLogo from "@/logo/ggsqr-solutions-logo.jpg";
import skillsDaLogo from "@/logo/SkillsDA-Logo-dark.png";
import thirdEyeLogo from "@/logo/3rd-eye-logo.png";
import kwickLogo from "@/logo/kwick_soft_logo.png";
import webhackLogo from "@/logo/webhack-solutions.jpeg";

const partnerLinks = {
  iDefence: "https://idefence-innovations.com/",
  ggsqr: "https://www.ggsqr.in/",
};

const mediaPartnerLinks = {
  publications: "https://4n6.org.in/",
  news: "https://4n6news.com/",
  webhack: "https://webhacksolutions.com/",
};

export function IfipConferencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <style>{`
        @keyframes subtleFloatBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-register-bounce {
          animation: subtleFloatBounce 2.4s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
        }
        .animate-register-bounce:hover,
        .animate-register-bounce:focus-visible {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top Institutional Reference Bar */}
      <div className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3 text-xs tracking-wider text-muted-foreground uppercase">
          <div className="flex items-center gap-3 font-mono">
            <img
              src={ifipLogo}
              alt="IFIP"
              className="h-10 w-auto object-contain mix-blend-multiply"
            />
            <span>IFIP Working Group 11.9 • Digital Forensics</span>
          </div>
          <a
            href="https://www.ifip.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
          >
            ifip.org
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <header className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <p className="mt-8 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Conference Registration &amp; Delegate Information
          </p>

          <div className="mt-5 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <img
              src={ifipLogo}
              alt="IFIP"
              className="h-20 w-auto shrink-0 object-contain mix-blend-multiply sm:h-24"
            />
            <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              IFIP Working Group 11.9 Conference on Digital Forensics
            </h1>
          </div>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            IFIP Working Group 11.9 on Digital Forensics is an active international community of
            scientists, engineers, and practitioners dedicated to advancing the state of the art of
            research and practice in the emerging field of digital forensics.
          </p>

          {/* Mission Block */}
          <div className="mt-10 rounded-2xl border border-border/70 bg-card/70 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl border-l-2 border-primary/30 pl-5">
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Mission Statement
                </span>
                <p className="mt-2 text-base leading-relaxed font-medium text-foreground sm:text-lg">
                  Digital forensics is the scientific study of the processes involved in acquiring,
                  preserving, examining, analyzing and presenting all forms of electronic evidence.
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href={REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Open Registration Portal
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section
        aria-label="Conference details"
        className="mx-auto grid max-w-6xl gap-3 px-6 py-6 sm:grid-cols-3 sm:gap-4 sm:py-8"
      >
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <CalendarDays className="h-4 w-4" />
            Date
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">7–8 Jan 2027</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <MapPin className="h-4 w-4" />
            Venue
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">Eros Hotel, Nehru Place</p>
        </div>
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 shadow-sm transition-colors hover:border-border sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <FileText className="h-4 w-4" />
            Call for Papers
          </div>
          <p className="mt-3 text-lg font-medium text-foreground">Closed</p>
        </div>
      </section>

      {/* Main Content */}
      <main>
        <CinematicGallery showHeading={false} singleSlide />
      </main>

      <section
        id="partners"
        aria-labelledby="conference-partners"
        className="mx-auto max-w-6xl border-t border-border/60 px-6 py-16 md:py-20"
      >
        <h2
          id="conference-partners"
          className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Conference Partners
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            {
              name: "iDefence Innovations Pvt. Ltd.",
              logo: idefenceLogo,
              href: partnerLinks.iDefence,
            },
            { name: "GGSQR Solutions", logo: ggsqrLogo, href: partnerLinks.ggsqr },
          ].map((partner) => (
            <div
              key={partner.name}
              className="flex min-h-52 flex-col items-center rounded-2xl border border-border/70 bg-card/60 px-5 py-5 text-center shadow-sm transition-colors hover:border-border hover:bg-muted/30"
            >
              <span className="text-base font-semibold tracking-wide text-foreground">
                {partner.name}
              </span>
              {partner.logo ? (
                partner.href ? (
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${partner.name} website`}
                    className="mt-4 transition-opacity hover:opacity-80"
                  >
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="h-28 w-full max-w-52 rounded-lg bg-white object-contain p-2"
                    />
                  </a>
                ) : (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="mt-4 h-28 w-full max-w-52 rounded-lg bg-white object-contain p-2"
                  />
                )
              ) : null}
            </div>
          ))}
        </div>
        <h3 className="mt-10 text-lg font-semibold tracking-tight text-foreground">
          Media Partners
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            {
              name: "4N6 Publications",
              logo: fourN6PublicationsLogo,
              href: mediaPartnerLinks.publications,
            },
            { name: "4N6 News", logo: fourN6NewsLogo, href: mediaPartnerLinks.news },
            {
              name: "WebHack Solutions",
              logo: webhackLogo,
              href: mediaPartnerLinks.webhack,
            },
          ].map((mediaPartner) => (
            <div
              key={mediaPartner.name}
              className="flex min-h-52 flex-col items-center rounded-2xl border border-border/70 bg-card/60 px-5 py-5 text-center shadow-sm transition-colors hover:border-border hover:bg-muted/30"
            >
              <span className="text-base font-semibold tracking-wide text-foreground">
                {mediaPartner.name}
              </span>
              {mediaPartner.href ? (
                <a
                  href={mediaPartner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${mediaPartner.name} website`}
                  className="mt-4 transition-opacity hover:opacity-80"
                >
                  <img
                    src={mediaPartner.logo}
                    alt={`${mediaPartner.name} logo`}
                    className="h-28 w-full max-w-52 rounded-lg bg-white object-contain p-2"
                  />
                </a>
              ) : (
                <img
                  src={mediaPartner.logo}
                  alt={`${mediaPartner.name} logo`}
                  className="mt-4 h-28 w-full max-w-52 rounded-lg bg-white object-contain p-2"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        id="sponsors"
        aria-labelledby="conference-sponsors"
        className="mx-auto max-w-6xl border-t border-border/60 px-6 py-16 md:py-20"
      >
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Conference Partners
        </p>
        <h2
          id="conference-sponsors"
          className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Sponsors
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {sponsors.map((sponsor) => {
            if (sponsor === "CYETHACK SOLUTIONS") {
              return (
              <a
                key={sponsor}
                href="https://www.cyethack.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Cyethack Solutions website"
                className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/60 px-4 py-4 text-center shadow-sm transition-colors hover:border-border hover:bg-muted/30"
              >
                <img
                  src={cyethackLogo}
                  alt="Cyethack Solutions logo"
                  className="h-16 w-full max-w-36 object-contain"
                />
                <span className="text-sm font-medium tracking-wide text-foreground">
                  {sponsor}
                </span>
              </a>
              );
            }
            if (sponsor === "FORENSIC CYBERTECH") {
              return (
              <a
                key={sponsor}
                href="https://forensiccybertech.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Forensic Cybertech website"
                className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/60 px-4 py-4 text-center shadow-sm transition-colors hover:border-border hover:bg-muted/30"
              >
                <img
                  src={forensicCybertechLogo}
                  alt="Forensic Cybertech logo"
                  className="h-16 w-full max-w-36 object-contain"
                />
                <span className="text-sm font-medium tracking-wide text-foreground">
                  {sponsor}
                </span>
              </a>
              );
            }
            const sponsorLinks: Record<string, { href: string; logo: string }> = {
              "KWICK FORENSIC": { href: "https://kwickforensic.com/", logo: kwickLogo },
              SKILLSDA: { href: "https://skillsdalms.com/", logo: skillsDaLogo },
              "3RD EYE": { href: "https://3ets.in/", logo: thirdEyeLogo },
              "GGSQR SOLUTIONS": { href: "https://www.ggsqr.in/", logo: ggsqrLogo },
            };
            const sponsorLink = sponsorLinks[sponsor];
            if (sponsorLink) {
              return (
                <a
                  key={sponsor}
                  href={sponsorLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${sponsor} website`}
                  className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/60 px-4 py-4 text-center shadow-sm transition-colors hover:border-border hover:bg-muted/30"
                >
                  {sponsorLink.logo ? (
                    <img
                      src={sponsorLink.logo}
                      alt={`${sponsor} logo`}
                      className="h-16 w-full max-w-36 object-contain"
                    />
                  ) : null}
                  <span className="text-sm font-medium tracking-wide text-foreground">
                    {sponsor}
                  </span>
                </a>
              );
            }
            return (
              <div
                key={sponsor}
                className="flex min-h-20 items-center justify-center rounded-2xl border border-border/70 bg-card/60 px-4 py-5 text-center text-sm font-medium tracking-wide text-foreground shadow-sm transition-colors hover:border-border hover:bg-muted/30 sm:text-base"
              >
                {sponsor}
              </div>
            );
          })}
        </div>
      </section>

      {/* Persistent Bouncing Floating "Register Now" Button (Bottom Right) */}
      <div className="fixed right-6 bottom-6 z-50 max-[639px]:right-3 max-[639px]:bottom-3">
        <a
          href={REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Register Now for IFIP Working Group 11.9 Conference"
          className="animate-register-bounce group flex items-center gap-2.5 rounded-full border border-foreground bg-foreground px-5 py-3 text-sm font-medium tracking-wide text-background shadow-lg transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:outline-none max-[639px]:px-4 max-[639px]:py-2.5"
        >
          <span>Register Now</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
