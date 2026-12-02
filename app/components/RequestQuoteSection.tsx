import { Phone, MessageCircle } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { SITE } from "../lib/site";

const GOLD = "#FFC20E";

export default function RequestQuoteSection() {
  return (
    <section className="bg-white dark:bg-[#0A0C10] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        <div className="mb-10 max-w-xl">
          <span className="mb-4 inline-block text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>
            Get a Quote
          </span>
          <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white sm:text-4xl">
            Request a free cabro & concrete quote
          </h2>
          <p className="mt-3 text-base text-slate-500">
            Four quick answers and it lands in our inbox. We call you back with a price.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
            <QuoteForm source="homepage" />
          </div>

          {/* Info panel */}
          <div className="rounded-2xl bg-[#0D1B30] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">Before you request a quote</h3>

            <p className="mt-3 text-sm leading-7 text-white/55">
              Our team provides accurate quotations for cabro paving, culverts, kerbs and fencing posts across Nairobi, Kiambu and nearby regions.
            </p>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Not sure of the size? Pick a rough range and we will confirm it with you. Site photos on WhatsApp help us price faster.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-white/35">For urgent assistance</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`tel:${SITE.phone}`}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#0D1B30] transition hover:brightness-110"
                  style={{ background: GOLD }}
                >
                  <Phone size={14} />
                  {SITE.phoneDisplay}
                </a>
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  <MessageCircle size={14} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
