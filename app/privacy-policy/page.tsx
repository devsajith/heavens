import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { buildOpenGraph } from "../lib/seo";
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  FileText, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowLeft,
  Calendar,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Heavens Munnar Holiday Resort",
  description:
    "Read the Privacy Policy for Heavens Munnar Holiday Resort. Learn how we collect, protect, and handle guest personal data and reservation information.",
  alternates: {
    canonical: "https://heavensmunnar.com/privacy-policy",
  },
  openGraph: buildOpenGraph(
    "Privacy Policy | Heavens Munnar Holiday Resort",
    "How Heavens Munnar Holiday Resort collects, protects, and handles guest reservation information.",
    "/privacy-policy"
  ),
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "October 31, 2026";

  const sections = [
    {
      id: "information-collected",
      title: "1. Information We Collect",
      icon: Eye,
      content: [
        {
          heading: "Personal Identification Information",
          text: "When you inquire, reserve a room, or book a 4x4 safari, we may collect your name, phone number, email address, government identification details (required by local hospitality laws at check-in), and residential address."
        },
        {
          heading: "Booking & Stay Preferences",
          text: "Dates of arrival and departure, number of adults and children, room selection, special dietary or accessibility requests, and transportation requirements."
        },
        {
          heading: "Communication Records",
          text: "Messages sent through WhatsApp, telephone calls, web inquiry forms, and email communications with our reservations and front desk staff."
        },
        {
          heading: "Technical & Browsing Data",
          text: "Basic device details, browser type, referral URLs, IP address, and interaction data collected automatically to optimize website responsiveness and load speeds."
        }
      ]
    },
    {
      id: "how-we-use",
      title: "2. How We Use Your Information",
      icon: FileText,
      content: [
        {
          heading: "Fulfilling Reservations & Stays",
          text: "To process your room booking, assign appropriate accommodations, arrange customized sightseeing tours, and coordinate 4x4 off-road safaris."
        },
        {
          heading: "Guest Communications & Support",
          text: "To send booking confirmations, arrival directions via Highway 85, road updates, weather alerts, and respond promptly to your pre-arrival or stay inquiries."
        },
        {
          heading: "Safety & Emergency Protocols",
          text: "To verify guest identities at check-in as mandated by Kerala Tourism and local administration regulations, and to reach emergency contacts if necessary during off-road excursions."
        },
        {
          heading: "Service Improvement",
          text: "To evaluate guest feedback, improve resort amenities, maintain the swimming pool and campfire facilities, and enhance our web booking interface."
        }
      ]
    },
    {
      id: "whatsapp-communication",
      title: "3. Direct WhatsApp & Phone Communications",
      icon: Phone,
      content: [
        {
          heading: "Consent for Direct Assistance",
          text: "By initiating a conversation with our resort via WhatsApp or phone (+91 7902832575 / +91 8606392143), you consent to receiving essential reservation updates, location pins, and check-in assistance directly on your messaging app."
        },
        {
          heading: "No Spam Policy",
          text: "We never sell your phone number or send spam marketing blasts. WhatsApp is utilized strictly for real-time guest concierge services, safari schedules, and customer support."
        }
      ]
    },
    {
      id: "sharing-disclosure",
      title: "4. Information Sharing & Third Parties",
      icon: Lock,
      content: [
        {
          heading: "Zero Data Selling",
          text: "Heavens Munnar Holiday Resort does not sell, trade, or rent guest personal details to any third-party marketing agencies under any circumstances."
        },
        {
          heading: "Authorized Service Partners",
          text: "We only share strictly necessary information (such as traveler names and pickup points) with vetted safari drivers, local guides, or transport providers who help deliver your reserved experiences."
        },
        {
          heading: "Legal Requirements",
          text: "We may disclose guest information to law enforcement or statutory authorities only when required by applicable Indian laws, court orders, or official government regulations."
        }
      ]
    },
    {
      id: "data-security",
      title: "5. Data Security & Retention",
      icon: ShieldCheck,
      content: [
        {
          heading: "Safeguards",
          text: "We implement physical, electronic, and administrative safeguards to protect your personal details against unauthorized access, alteration, disclosure, or destruction."
        },
        {
          heading: "Retention Period",
          text: "Guest registers and identification copies collected during check-in are preserved securely in accordance with statutory hospitality records retention mandates in Kerala."
        }
      ]
    },
    {
      id: "guest-rights",
      title: "6. Your Rights & Choices",
      icon: CheckCircle2,
      content: [
        {
          heading: "Access & Corrections",
          text: "You have the right to review, update, or correct the personal data we hold about you by contacting our front desk at any time."
        },
        {
          heading: "Opting Out",
          text: "You can request to stop receiving non-essential promotional messages or seasonal package discounts by replying 'STOP' or messaging us directly."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfaf7] text-stone-900 selection:bg-[#b85d2a] selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Header Hero */}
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
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Trust & Transparency</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              At Heavens Munnar Holiday Resort, we value your trust and are committed to safeguarding your privacy and personal data when you stay with us, book tour packages, or browse our website.
            </p>

            <div className="flex items-center gap-2 mt-6 text-xs text-stone-400">
              <Calendar className="w-4 h-4 text-[#e08e5e]" />
              <span>Last Updated: {lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {/* Quick Notice Card */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 mb-10 flex items-start gap-4 text-amber-950">
            <AlertCircle className="w-5 h-5 text-[#b85d2a] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm leading-relaxed">
              <strong className="font-bold text-stone-900">Summary:</strong> We collect only necessary details to manage your resort bookings, room accommodations, and 4x4 sightseeing tours safely. We never sell your personal information.
            </div>
          </div>

          {/* Sections List */}
          <div className="space-y-12">
            {sections.map((section) => {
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
                    {section.content.map((item, idx) => (
                      <div key={idx} className="border-l-2 border-[#b85d2a]/40 pl-4 py-0.5">
                        <h3 className="text-sm font-bold text-stone-900 mb-1">
                          {item.heading}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Contact Box */}
          <div className="mt-12 bg-[#16241c] text-white rounded-3xl p-6 sm:p-8 border border-stone-800">
            <h3 className="text-xl font-bold tracking-tight text-white mb-2">
              Have Questions About Your Privacy?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
              If you have any questions, feedback, or requests regarding this Privacy Policy or your personal information, feel free to reach out to our management desk:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                <MapPin className="w-4 h-4 text-[#e08e5e] shrink-0" />
                <span>Near Jacobite Church, Valara, Adimali, Kerala - 685561</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:7902832575" className="hover:underline font-bold text-white">
                  +91 7902832575 / +91 8606392143
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
