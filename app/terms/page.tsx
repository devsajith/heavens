import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { buildOpenGraph } from "../lib/seo";
import { 
  FileCheck2, 
  Clock, 
  CreditCard, 
  Ban, 
  Mountain, 
  Flame, 
  ShieldAlert, 
  Gavel, 
  ArrowLeft,
  Calendar,
  AlertTriangle
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | Heavens Munnar Holiday Resort",
  description:
    "Review the Terms and Conditions for booking rooms, 4x4 jeep safaris, and sightseeing packages at Heavens Munnar Holiday Resort in Valara, Adimali, Kerala.",
  alternates: {
    canonical: "https://heavensmunnar.com/terms",
  },
  openGraph: buildOpenGraph(
    "Terms & Conditions | Heavens Munnar Holiday Resort",
    "Booking terms for rooms, 4x4 jeep safaris, and sightseeing packages at Heavens Munnar Holiday Resort.",
    "/terms"
  ),
};

export default function TermsAndConditionsPage() {
  const lastUpdated = "October 31, 2026";

  const termsSections = [
    {
      id: "booking-checkin",
      title: "1. Room Reservations, Check-In & Check-Out",
      icon: Clock,
      clauses: [
        {
          heading: "Check-In and Check-Out Timings",
          desc: "Standard check-in time is 1:00 PM and standard check-out time is 11:00 AM. Early check-in or late check-out is strictly subject to room availability and prior front desk confirmation."
        },
        {
          heading: "Mandatory Government Identification",
          desc: "In accordance with Government of Kerala and local administrative regulations, every adult guest must produce a valid government-issued photo ID (Aadhaar, Passport, Voter ID, or Driving License) upon check-in. PAN cards are not accepted as proof of address."
        },
        {
          heading: "Occupancy Limits",
          desc: "Each room category specifies maximum adult and child occupancy. Extra guests exceeding the confirmed booking allowance may incur additional charges or require an additional room reservation."
        }
      ]
    },
    {
      id: "payments-pricing",
      title: "2. Rates, Deposits & Payment Terms",
      icon: CreditCard,
      clauses: [
        {
          heading: "Pricing & Currency",
          desc: "All tariff rates are quoted in Indian Rupees (INR) and are inclusive of applicable taxes unless specified otherwise in your customized booking estimate."
        },
        {
          heading: "Advance Confirmation Deposit",
          desc: "To secure room dates or guaranteed 4x4 safari slots, an advance confirmation token deposit is required. Balance payments are settled upon arrival during check-in via UPI, bank transfer, or cash."
        },
        {
          heading: "Tariff Variations",
          desc: "Resort management reserves the right to modify tariffs for peak holiday periods (such as Diwali, Christmas, New Year, and summer vacation seasons) without prior notice for non-confirmed inquiries."
        }
      ]
    },
    {
      id: "cancellation-refund",
      title: "3. Cancellation, Rescheduling & Refund Policy",
      icon: Ban,
      clauses: [
        {
          heading: "Standard Cancellations",
          desc: "Cancellations made 7 or more days prior to your scheduled check-in date are eligible for an 80% refund of the advance deposit (20% retained as administrative processing fee)."
        },
        {
          heading: "Late Cancellations & No-Shows",
          desc: "Cancellations made within 48 hours of check-in or failure to arrive (No-Show) will result in forfeiture of 100% of the advance deposit."
        },
        {
          heading: "Date Rescheduling",
          desc: "Rescheduling of confirmed booking dates may be permitted once, free of charge, if requested at least 5 days prior to arrival, subject to room availability and applicable tariff adjustments."
        }
      ]
    },
    {
      id: "safari-adventures",
      title: "4. 4x4 Off-Road Safaris & Sightseeing Excursions",
      icon: Mountain,
      clauses: [
        {
          heading: "Nature of Excursions",
          desc: "Our 4x4 jeep safaris to Mammala, Kuthirakuthi, pine forests, and waterfalls navigate rugged, unpaved mountainous terrain. Pregnant women, infants, and guests with severe back conditions or heart ailments are advised against rough off-road routes."
        },
        {
          heading: "Passenger Safety Guidelines",
          desc: "Guests must remain seated and adhere to all instructions provided by the assigned safari driver and guide. Standing on moving vehicles or leaning outside during uphill climbs is strictly prohibited."
        },
        {
          heading: "Weather & Forest Department Directives",
          desc: "Safari routes may be adjusted or temporarily halted if heavy rainfalls, landslides, or official Kerala Forest Department safety advisories restrict entry to certain trails."
        }
      ]
    },
    {
      id: "amenities-conduct",
      title: "5. Resort Amenities, Pool & Guest Conduct",
      icon: Flame,
      clauses: [
        {
          heading: "Swimming Pool Rules",
          desc: "Pool hours are from 7:00 AM to 7:00 PM. Appropriate swimwear is mandatory. Children below 14 must be accompanied by an adult guardian at all times. Diving and glassware inside the pool are strictly prohibited."
        },
        {
          heading: "Campfire & Music Regulations",
          desc: "Campfire sessions are conducted in designated outdoor spaces weather permitting. In respect of wildlife and neighboring guests, outdoor music and loud speakers must cease by 10:00 PM."
        },
        {
          heading: "Zero Tolerance for Illegal Substances",
          desc: "The consumption, possession, or distribution of illicit substances or narcotics is strictly forbidden and will result in immediate termination of the stay with notification to law enforcement."
        }
      ]
    },
    {
      id: "liability-jurisdiction",
      title: "6. Limitation of Liability & Jurisdiction",
      icon: Gavel,
      clauses: [
        {
          heading: "Valuables & Personal Belongings",
          desc: "The resort management cannot be held liable for loss, theft, or damage to personal valuables, money, or digital equipment brought into the property."
        },
        {
          heading: "Force Majeure",
          desc: "The resort is not liable for failure to provide services or cancellations arising from natural calamities, extreme weather, highway blockades, acts of God, strikes, or government lockdowns."
        },
        {
          heading: "Governing Law",
          desc: "These terms and conditions are governed by the laws of India. Any legal dispute or controversy shall be subject to the exclusive jurisdiction of the competent courts in Idukki District, Kerala."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfaf7] text-stone-900 selection:bg-[#b85d2a] selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <div className="bg-[#16241c] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-800">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-stone-300 hover:text-white transition mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#e08e5e] text-xs font-bold uppercase tracking-wider mb-4 border border-white/15">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Resort Guidelines & Policy</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
              Terms &amp; Conditions
            </h1>
            <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Please read these terms and conditions carefully before booking rooms, tour packages, or 4x4 off-road safaris at Heavens Munnar Holiday Resort.
            </p>

            <div className="flex items-center gap-2 mt-6 text-xs text-stone-400">
              <Calendar className="w-4 h-4 text-[#e08e5e]" />
              <span>Effective Date: {lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {/* Important Notice */}
          <div className="bg-emerald-950/10 border border-emerald-800/20 rounded-2xl p-5 mb-10 flex items-start gap-4">
            <ShieldAlert className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              <strong className="font-bold text-stone-900">Welcome to Heavens Munnar:</strong> By confirming a reservation or using resort facilities, you agree to comply with our resort rules, safety guidelines, and local environmental stewardship practices.
            </div>
          </div>

          {/* Sections List */}
          <div className="space-y-12">
            {termsSections.map((section) => {
              const Icon = section.icon;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs transition hover:shadow-xs"
                >
                  <div className="flex items-center gap-3.5 mb-6 border-b border-stone-100 pb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#16241c] text-white flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5 text-[#e08e5e]" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-5">
                    {section.clauses.map((clause, idx) => (
                      <div key={idx} className="border-l-2 border-[#b85d2a]/40 pl-4 py-0.5">
                        <h3 className="text-sm font-bold text-stone-900 mb-1">
                          {clause.heading}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {clause.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Contact & Clarifications Box */}
          <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 text-stone-800 shadow-xs">
            <h3 className="text-lg font-bold text-stone-900 mb-2">
              Questions Regarding Our Policies?
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mb-4 leading-relaxed">
              Our reservation team is glad to assist you with any clarifications before you finalize your travel plans:
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold">
              <a
                href="tel:7902832575"
                className="px-4 py-2.5 bg-[#16241c] text-white rounded-xl hover:bg-[#25392d] transition"
              >
                📞 Desk: +91 7902832575
              </a>
              <a
                href="https://wa.me/917902832575?text=Hi%20HEAVENS%20Munnar,%20I%20have%20a%20question%20about%20your%20terms%20and%20booking%20policies."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition"
              >
                💬 WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
