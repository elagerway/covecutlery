import Image from "next/image";
import type { Metadata } from "next";
import {
  Cog, Truck, Users, Globe, Phone, GraduationCap, Star, Tag, CheckCircle,
  CalendarCheck, Receipt, Inbox, PhoneCall,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InquiryForm from "@/components/InquiryForm";
import { safeJsonLd, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Business for Sale: Cove Blades Knife Sharpening | North Vancouver",
  description:
    "Cove Blades is for sale. A North Shore mobile knife-sharpening business with 500+ customers and a phone that still rings. Includes five machines, a 2016 Ram ProMaster van, the brand, phone number and booking system.",
  alternates: { canonical: "/business-for-sale" },
};

const stats = [
  { value: "500+", label: "Customers on file" },
  { value: "130+", label: "People who called about sharpening since May 2026" },
  { value: "15,000+", label: "Knives sharpened" },
  { value: "Since 2020", label: "Serving the North Shore" },
];

const included = [
  {
    icon: Cog,
    title: "Five sharpening machines",
    description:
      "Custom-built and Bucktool machines with Airplaten accessories. Everything needed to start sharpening again right away.",
  },
  {
    icon: Truck,
    title: "2016 Ram ProMaster high-roof van",
    description:
      "About 203,500 km, in good working condition with some cosmetic wear. The mobile workshop that takes the service to customers' doors.",
  },
  {
    icon: Users,
    title: "500+ customers",
    description:
      "Homeowners, home cooks, and restaurants across the North Shore and Metro Vancouver, nearly all with a phone number on file.",
  },
  {
    icon: Globe,
    title: "Brand, website & domain",
    description:
      "The Cove Blades name, coveblades.com, and the booking and admin system behind it.",
  },
  {
    icon: Phone,
    title: "Business phone number",
    description:
      "604-210-8180, the number customers already call and text to book and ask questions.",
  },
  {
    icon: GraduationCap,
    title: "Train to be Sharp course",
    description:
      "The online sharpening course and its content, an additional product line beyond service work.",
  },
  {
    icon: Star,
    title: "Reviews & social accounts",
    description:
      "The Google Business profile with its five-star reviews, plus Instagram and the other Cove Blades social accounts.",
  },
];

const vanPhotos = [
  { src: "/for-sale/van-front-left.jpg", alt: "Front and driver's side of the white Ram ProMaster van", caption: "Front, driver's side" },
  { src: "/for-sale/van-front-right.jpg", alt: "Front and passenger side of the van", caption: "Front, passenger side" },
  { src: "/for-sale/van-right-side.jpg", alt: "Passenger side of the van with its sliding door", caption: "Sliding door side" },
  { src: "/for-sale/van-rear-left.jpg", alt: "Rear doors and driver's side of the van", caption: "Rear doors" },
  { src: "/for-sale/van-dealer.jpg", alt: "Side view of a similar white Ram ProMaster at a dealership", caption: "Dealer photo of a similar van" },
];

const systems = [
  {
    icon: CalendarCheck,
    title: "Booking",
    description: "Customers book online and get automatic confirmations and reminders by text.",
  },
  {
    icon: Receipt,
    title: "Invoicing",
    description: "Send invoices, take cards or e-Transfer, and issue receipts and refunds.",
  },
  {
    icon: Inbox,
    title: "Customers and messages",
    description: "Customer records, texts, emails and text campaigns, all in one admin area.",
  },
  {
    icon: PhoneCall,
    title: "Phone answering",
    description: "An AI agent answers every call, handles common questions and logs a summary.",
  },
];

const operations = [
  "Mobile service: the van goes to customers, with online booking and automated reminders",
  "24/7 secure drop box for customers who'd rather drop off and pick up",
  "Restaurant and commercial accounts, plus event and market pop-ups",
  "Published pricing with a 30-day sharpness guarantee",
  "Service area covering the North Shore, Vancouver, Burnaby, and the Lower Mainland",
];

export default function BusinessForSalePage() {
  const breadcrumbJsonLd = breadcrumbSchema([
    { name: "Home", url: "https://coveblades.com" },
    { name: "Business for Sale", url: "https://coveblades.com/business-for-sale" },
  ]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "#0D1117", fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative py-24 px-6 overflow-hidden" style={{ backgroundColor: "#0D1117" }}>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,160,23,0.07) 0%, transparent 55%, rgba(30,144,255,0.04) 100%)",
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs uppercase tracking-wider"
              style={{ backgroundColor: "rgba(212,160,23,0.1)", color: "#D4A017", border: "1px solid rgba(212,160,23,0.3)" }}
            >
              <Tag size={14} />
              Business for sale
            </div>
            <h1
              className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-6"
              style={{ color: "#FFFFFF" }}
            >
              Cove Blades is <span style={{ color: "#D4A017" }}>for sale</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed mb-8" style={{ color: "#9CA3AF" }}>
              A mobile knife-sharpening business on the North Shore with 500+ customers, a
              full set of equipment, and a phone that still rings.
            </p>
            <a
              href="#inquire"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:brightness-110 active:scale-95"
              style={{ backgroundColor: "#D4A017", color: "#0D1117" }}
            >
              Ask about the business
            </a>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border p-5 text-center"
                style={{ backgroundColor: "#161B22", borderColor: "#30363D" }}
              >
                <p className="text-2xl sm:text-3xl font-bold" style={{ color: "#D4A017" }}>{s.value}</p>
                <p className="text-xs sm:text-sm mt-1" style={{ color: "#9CA3AF" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demand */}
        <section className="py-16 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ color: "#FFFFFF" }}>
              Customers are still calling
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "#D1D5DB" }}>
              We paused bookings in early November 2026 to sell the business. Since then,
              more than 30 people have called to get something sharpened. A new owner can start
              with that demand and a customer list built since 2020.
            </p>
          </div>
        </section>

        {/* What's included */}
        <section className="py-16 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center" style={{ color: "#FFFFFF" }}>
              What&rsquo;s <span style={{ color: "#D4A017" }}>Included</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {included.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border p-6"
                  style={{ backgroundColor: "#161B22", borderColor: "#30363D" }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "rgba(212,160,23,0.1)" }}
                    >
                      <f.icon size={20} style={{ color: "#D4A017" }} />
                    </div>
                    <h3 className="font-bold" style={{ color: "#FFFFFF" }}>{f.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#9CA3AF" }}>{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Van photos */}
        <section className="py-16 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: "#FFFFFF" }}>
              The van
            </h2>
            <p className="mb-8 max-w-2xl" style={{ color: "#9CA3AF" }}>
              2016 Ram ProMaster high-roof, about 203,500 km, photographed in December 2026.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {vanPhotos.map((photo, i) => (
                <figure key={photo.src} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={1600}
                    height={1200}
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 512px" : "(max-width: 1024px) 50vw, 256px"}
                    className="w-full h-auto rounded-lg"
                  />
                  <figcaption className="mt-2 text-sm" style={{ color: "#9CA3AF" }}>
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Systems */}
        <section className="py-16 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: "#FFFFFF" }}>
              The office work is already set up
            </h2>
            <p className="mb-10 max-w-2xl" style={{ color: "#9CA3AF" }}>
              Custom software handles the bookings, billing and phone, so one person can run
              the business from the van.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {systems.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <f.icon size={22} className="mt-0.5 shrink-0" style={{ color: "#D4A017" }} />
                  <div>
                    <h3 className="font-bold mb-1" style={{ color: "#FFFFFF" }}>{f.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#9CA3AF" }}>{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it runs */}
        <section className="py-16 px-6" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center" style={{ color: "#FFFFFF" }}>
              How the Business <span style={{ color: "#D4A017" }}>Runs</span>
            </h2>
            <ul className="space-y-3">
              {operations.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: "#D4A017" }} />
                  <span style={{ color: "#D1D5DB" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Inquiry */}
        <section id="inquire" className="py-16 px-6 scroll-mt-24" style={{ borderTop: "1px solid #30363D" }}>
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 text-center" style={{ color: "#FFFFFF" }}>
              Interested? <span style={{ color: "#D4A017" }}>Let&rsquo;s talk.</span>
            </h2>
            <p className="text-center mb-8" style={{ color: "#9CA3AF" }}>
              Ask for the price, the financials or a time to see the van and machines. You can
              also email{" "}
              <a
                href="mailto:info@coveblades.com?subject=Cove%20Blades%20business%20for%20sale"
                className="underline"
                style={{ color: "#D4A017" }}
              >
                info@coveblades.com
              </a>
              .
            </p>
            <div
              className="rounded-xl border p-6 sm:p-8"
              style={{ backgroundColor: "#161B22", borderColor: "#30363D" }}
            >
              <InquiryForm
                serviceType="business-sale"
                buttonLabel="Ask about the business"
                successMessage="Thanks, we'll be in touch soon."
                messagePlaceholder="What would you like to know?"
                captchaAppearance="always"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
