import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Compass,
  Hotel,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  NZ_FLAGSHIP_PACKAGES,
  NZ_MARKETS,
  WHATSAPP_DISPLAY,
  WHATSAPP_LINK,
} from "@/lib/nz-tours-data";
import { NzTrustBlock } from "@/components/nz/NzTrustBlock";

export const metadata: Metadata = {
  title: "New Zealand Private and Small Group Tours | Bhuraro",
  description:
    "Private and small group tours of all New Zealand, with hotels and door to door pickup included. Ready itineraries or a custom trip. Get a quote.",
};

export default function NzToursOverviewPage() {
  return (
    <div className="space-y-16 bg-[#090d16] pb-20 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src="/assets/images/affiliate/Australia orNew Zealand.jpg"
            alt="New Zealand Southern Alps and coastal fjords"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090d16]/85 via-[#090d16]/80 to-[#090d16]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00a8e8]/30 bg-[#00a8e8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            <Compass className="h-3.5 w-3.5" /> New Zealand Tours · UK · India · Australia · USA
          </span>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            See all of New Zealand your way. Private or small group, hotels included, picked up at
            your door.
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Bhuraro plans complete New Zealand trips from arrival to departure: your hotels, your
            driver or driver-guide, and daily pickup from your airport or accommodation. Choose a
            ready itinerary below or tell us what you want and we will build it—combining tours run
            directly by our team with vetted, licensed New Zealand local operators.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/custom-trip" className="brand-btn rounded-xl px-6 py-3.5 text-sm font-extrabold">
              Get a Free Quote →
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" /> Chat on WhatsApp{" "}
              {WHATSAPP_DISPLAY}
            </a>
            <Link
              href="/private-or-small-group"
              className="inline-flex items-center rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/5"
            >
              Private vs Small Group
            </Link>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            Door-to-Door Simplicity
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">Why Book With Bhuraro</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              icon: Car,
              title: "Daily Door-to-Door Pickup",
              desc: "Collected directly from your airport, hotel, or accommodation address every day.",
            },
            {
              icon: Users,
              title: "Private or Small Group",
              desc: "Exclusive private tours for your family/party, or curated small-group departures.",
            },
            {
              icon: Hotel,
              title: "Hotels Arranged",
              desc: "Budget, Mid-range, or Premium hotels and lodges coordinated across every stop.",
            },
            {
              icon: MessageCircle,
              title: "Single WhatsApp Contact",
              desc: "One point of contact before, during, and after your New Zealand journey.",
            },
            {
              icon: ShieldCheck,
              title: "Vetted Operations",
              desc: "Guided by our own team or licensed local New Zealand operators we trust.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-panel rounded-2xl p-5">
                <Icon className="mb-3 h-5 w-5 text-[#00a8e8]" />
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Flagship Packages */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
              Ready Itineraries
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Choose Your New Zealand Trip
            </h2>
          </div>
          <Link
            href="/nz-tours/regions"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
          >
            Short Regional Breaks (3–5 Days) <ArrowRight className="h-3.5 w-3.5 text-[#00a8e8]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {NZ_FLAGSHIP_PACKAGES.map((pkg) => (
            <div
              key={pkg.slug}
              className="glass-panel flex flex-col justify-between overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-[#00a8e8]/50"
            >
              <div>
                <div className="relative h-52">
                  <img src={pkg.heroImage} alt={pkg.name} className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#090d16]/85 px-3 py-1 text-xs font-bold text-[#00a8e8]">
                    {pkg.code} · {pkg.durationDays} Days
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-white">{pkg.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-[#00a8e8]">
                    <MapPin className="h-3.5 w-3.5" /> {pkg.routeSummary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{pkg.overview}</p>

                  <div className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Private tour from</span>
                      <span className="font-extrabold text-[#00a8e8]">
                        NZ${pkg.privatePriceNzd.toLocaleString("en-US")} pp
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Small group from</span>
                      <span className="font-bold text-white">
                        NZ${pkg.smallGroupPriceNzd.toLocaleString("en-US")} pp
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 p-5">
                <Link
                  href={`/nz-tours/${pkg.slug}`}
                  className="brand-btn flex-1 rounded-xl py-2.5 text-center text-xs font-extrabold"
                >
                  View Itinerary
                </Link>
                <Link
                  href={`/custom-trip?package=${encodeURIComponent(`${pkg.name} (${pkg.durationDays} Days)`)}`}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                >
                  Quote
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Trip & Regional Banner */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00a8e8]">
                11 Regional Packages
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                Short on Time? Explore Regional Packages
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                3 to 5 day focused itineraries covering Queenstown & Milford Sound, Rotorua, West
                Coast glaciers, Northland, Fiordland, and Abel Tasman.
              </p>
            </div>
            <Link
              href="/nz-tours/regions"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
            >
              Browse All 11 Regional Tours <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Bespoke Planning
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                Build a Custom New Zealand Trip
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Tell us your travel dates, group size, hotel tier, and dietary needs—we reply
                within 24 hours with a tailored itinerary and transparent price.
              </p>
            </div>
            <Link
              href="/custom-trip"
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-[#00a8e8] hover:underline"
            >
              Open Custom Trip Request Form <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Regional Visitor Guides: UK, India, Australia, USA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00a8e8]">
            Tailored Currency & Flight Planning
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            Travelling to New Zealand From:
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(NZ_MARKETS).map((m) => (
            <Link
              key={m.slug}
              href={`/nz-tours-from-${m.slug}`}
              className="glass-panel group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[#00a8e8]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white group-hover:text-[#00a8e8]">
                  {m.country}
                </h3>
                <span className="rounded bg-white/10 px-2 py-0.5 text-xs font-bold text-[#00a8e8]">
                  {m.currencyCode}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{m.flightTip}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#00a8e8]">
                <CheckCircle2 className="h-3.5 w-3.5" /> View {m.country} Guide →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <NzTrustBlock />
      </section>
    </div>
  );
}
