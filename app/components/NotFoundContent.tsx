"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { 
  Compass, 
  Home, 
  ArrowLeft, 
  Phone, 
  MapPin, 
  Mountain, 
  Waves, 
  Bed, 
  Camera, 
  MessageCircle, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function NotFoundContent() {
  const router = useRouter();

  const helpfulLinks = [
    {
      title: "Rooms & Suites",
      desc: "Deluxe forest accommodations with mist-clad valley views.",
      href: "/#rooms",
      icon: Bed,
      badge: "Stay with us",
      color: "bg-emerald-50 text-emerald-800 border-emerald-200",
      iconBg: "bg-emerald-700 text-white"
    },
    {
      title: "Waterfalls & Sights",
      desc: "Valara, Cheeyappara, and hidden Western Ghats waterfalls.",
      href: "/#attractions",
      icon: Waves,
      badge: "Sightseeing",
      color: "bg-cyan-50 text-cyan-800 border-cyan-200",
      iconBg: "bg-cyan-700 text-white"
    },
    {
      title: "4x4 Off-Road Safari",
      desc: "Mammala jeep safaris, elephant trails, and mountain peaks.",
      href: "/#activities",
      icon: Mountain,
      badge: "Adventure",
      color: "bg-amber-50 text-amber-800 border-amber-200",
      iconBg: "bg-[#b85d2a] text-white"
    },
    {
      title: "Photo & Video Gallery",
      desc: "Real captures of resort views, rooms, and misty landscapes.",
      href: "/#gallery",
      icon: Camera,
      badge: "Visual Tour",
      color: "bg-stone-100 text-stone-800 border-stone-200",
      iconBg: "bg-stone-800 text-white"
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfaf7] text-stone-900 selection:bg-[#b85d2a] selection:text-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main 404 Section */}
      <main className="flex-1 flex flex-col">
        {/* Hero Banner with Background Image */}
        <div className="relative w-full overflow-hidden bg-[#16241c] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-stone-800">
          {/* Background Scenic Landscape Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/explore/valaraView.webp"
              alt="Misty Munnar hills and tea valleys at Heavens Munnar Holiday Resort"
              fill
              priority
              className="object-cover object-center opacity-25 filter blur-[1px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#16241c]/90 via-[#16241c]/80 to-[#16241c]" />
          </div>

          {/* Content Container */}
          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Compass badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-stone-200 text-xs font-semibold tracking-wider uppercase mb-6">
              <Compass className="w-4 h-4 text-[#e08e5e] animate-[spin_12s_linear_infinite]" />
              <span>Trail Notice • Error 404</span>
            </div>

            {/* Giant Graphic 404 */}
            <div className="relative mb-4">
              <span className="text-8xl sm:text-9xl md:text-[11rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-stone-100 via-stone-300 to-stone-500/50 select-none drop-shadow-sm">
                404
              </span>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-xs sm:text-sm font-black uppercase tracking-[0.35em] text-[#e08e5e] bg-[#16241c]/90 px-4 py-1 rounded-full border border-[#e08e5e]/40 shadow-lg">
                  Off the Trail
                </span>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 max-w-2xl">
              Lost in the Munnar Mist?
            </h1>

            {/* Description */}
            <p className="text-stone-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mb-8 font-normal">
              The trail you followed seems to have drifted into the clouds. The page you are looking for has been moved, renamed, or is resting in the serene hills of Idukki.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#b85d2a] hover:bg-[#a14e20] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Return to Resort Home</span>
              </Link>

              <button
                type="button"
                onClick={() => router.back()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-stone-300" />
                <span>Go Back to Previous Page</span>
              </button>
            </div>
          </div>
        </div>

        {/* Helpful Destinations Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 w-full">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest text-[#b85d2a] uppercase">
              Chart Your Route
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
              Popular Destinations & Pages
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-md mx-auto">
              Find exactly what you were looking for from these popular sections.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {helpfulLinks.map((item) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative flex flex-col p-5 bg-white rounded-2xl border border-stone-200/90 shadow-2xs hover:shadow-md hover:border-stone-300 transition-all duration-200 transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs ${item.iconBg}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border ${item.color}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-stone-900 group-hover:text-[#b85d2a] transition-colors mb-1.5 flex items-center justify-between">
                    <span>{item.title}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 transition-all text-[#b85d2a]" />
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed mt-auto">
                    {item.desc}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Immediate Assistance / Front Desk Box */}
          <div className="mt-12 bg-stone-900 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-stone-800 shadow-md">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none hidden md:block">
              <Compass className="w-72 h-72 text-white -mr-16 -mt-10" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e08e5e] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>24/7 Guest Assistance</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                  Looking for a booking or specific directions?
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
                  Our front desk team is always ready to guide you or assist with room availability and 4x4 safari bookings.
                </p>
                <div className="flex items-center gap-2 mt-3 text-xs text-stone-400 justify-center md:justify-start">
                  <MapPin className="w-3.5 h-3.5 text-[#e08e5e]" />
                  <span>Highway 85, Near Valara, Adimali, Munnar, Kerala 685561</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <a
                  href="https://wa.me/917902832575?text=Hi%20HEAVENS%20Munnar,%20I%20need%20help%20navigating%20your%20website%20or%20booking%20a%20stay."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:7902832575"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  <span>Call +91 7902832575</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
