
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Phone, Shield, Sparkles, Star } from 'lucide-react'
import SiteHeader from "@/components/site-header"
import SiteFooter from "@/components/site-footer"
import GlassPanel from "@/components/glass-panel"
import PricingCard from "@/components/pricing-card"
import ContactForm from "@/components/contact-form"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import AboutSection from "@/components/AboutSection"


export default function OnePageSite() {
  return (
    <div id="top" className="min-h-screen flex flex-col scroll-smooth">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero with provided background image via Source URL */}
        <section
          className="relative min-h-[80vh] flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.6)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-label="Hero"
        >
          <div className="absolute inset-0" />
          <div className="relative max-w-6xl mx-auto px-4 py-16 text-white">
            <GlassPanel className="p-6 md:p-8 max-w-3xl">
              <div className="flex items-start gap-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kadesmobile.jpg-scxW41uwz2ikUUzUCIvIURiBv3XwOs.jpeg"
                  alt="Kade's Mobile Detailing logo"
                  width={64}
                  height={64}
                  className="rounded-full shadow-md"
                />
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold leading-tight drop-shadow">
                    {"San Diego's Best Mobile Detailing And Ceramic Coating Service"}
                  </h1>
                  <p className="mt-3 text-white/90">
                    Fully Insured · Professional Ceramic Coatings · 100+ 5 STAR REVIEWS · WE COME TO YOU
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                <Badge className="bg-emerald-600 hover:bg-emerald-600 shadow">
                  We Come To You
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-white/20 text-white border-white/20 hover:bg-white/30"
                >
                  Cars • Trucks • RVs • Boats • Trailers
                </Badge>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 shadow-lg"
                >
                  <a href="tel:16197877150" aria-label="Call Kade's Mobile Detailing">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now: (619) 787-7150
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/20 text-white border-white/40">
                  <a href="#services">View Services</a>
                </Button>
              </div>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-white/90">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-emerald-300" />
                  <span>Fully Insured</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-300" />
                  <span>Pro Ceramic Coatings</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-emerald-300" />
                  <span>100+ Five-Star Reviews</span>
                </div>
              </div>
            </GlassPanel>
          </div>
        </section>

        {/* About */}
        <AboutSection/>

        {/* Services */}
        <section
          id="services"
          className="scroll-mt-24 relative"
          aria-label="Services"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.55)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            <h2 className="text-2xl md:text-3xl font-semibold text-white drop-shadow">
              {"San Diego's Most Popular Mobile Detailing Services"}
            </h2>
            <p className="text-white/85 mt-2">
              Build your own package or choose from our most requested details. Prices are estimates and vary by vehicle.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <PricingCard
                tier="Bronze Detail"
                sedanPrice="199$"
                suvPrice="225$"
                features={[
                  "Exterior wash + spray wax shine",
                  "Wheels & tires cleaned and shined",
                  "Thorough interior wipe-down + vacuum",
                  "Cracks/crevices + door jambs cleaned",
                  "Streak-free windows inside & out",
                ]}
                ctaService="Bronze Detail"
              />
              <PricingCard
                tier="Silver Detail"
                sedanPrice="264.99$"
                suvPrice="290$"
                features={[
                  "Premium foam bath + hand dry",
                  "Wheels/tires & wheel wells cleaned + shine",
                  "3-month exterior protection",
                  "Detailed interior clean w/ brushes/steam",
                  "Dash protection + jambs + streak-free glass",
                ]}
                ctaService="Silver Detail"
              />
              <PricingCard
                tier="Gold Detail"
                sedanPrice="349.99$"
                suvPrice="375$"
                features={[
                  "Foam bath + hand dry",
                  "Chemical decon + clay bar",
                  "6–12 month machine-applied protection",
                  "Trim protected, chrome polished",
                  "Deep interior clean + vacuum + glass",
                ]}
                ctaService="Gold Detail"
              />
              <PricingCard
                tier="Diamond Detail"
                sedanPrice="499.99$"
                suvPrice="525$"
                features={[
                  "Premium wash + wheel wells",
                  "Decon + clay + machine polish (paint)",
                  "Long-lasting paint protection",
                  "Chrome polish + trim restore/protect",
                  "Full interior detail + mats shampooed",
                ]}
                ctaService="Diamond Detail"
              />
            </div>

            {/* Ceramic coating value bullets */}
            <GlassPanel className="p-6 md:p-8 mt-8">
              <h3 className="text-xl md:text-2xl font-semibold text-white drop-shadow">
                Experience Unmatched Paint Protection From Nano Ceramic Coatings
              </h3>
              <ul className="mt-4 grid md:grid-cols-2 gap-3 text-white/90">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0 mt-[2px]" />
                  Corrects paint and prepares a flawless surface.
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0 mt-[2px]" />
                  Shields against UV, pollutants, bird droppings, harsh weather.
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0 mt-[2px]" />
                  Hydrophobic finish repels dirt—less frequent, easier washes.
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0 mt-[2px]" />
                  Preserve appearance and resale value—no more 4–6 month waxing.
                </li>
              </ul>
              <div className="mt-6">
                <Button asChild className="bg-emerald-600 hover:bg-emerald-700 shadow-md">
                  <a href="#contact">Get a ceramic coating quote</a>
                </Button>
              </div>
            </GlassPanel>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 relative"
          aria-label="Contact"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
            <GlassPanel className="p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-white drop-shadow">
                Contact & Booking
              </h2>
              <p className="text-white/90 mt-2">
                Tell us about your vehicle and goals. We&apos;ll confirm availability and send a personalized quote.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </GlassPanel>
          </div>
        </section>

          <Testimonials/>


          <FAQ />
      </main>

        
      <SiteFooter />
    </div>
  )
}
