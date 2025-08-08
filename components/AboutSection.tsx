import { CheckCircle, Shield, Sparkles, Star, Phone } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import GlassPanel from "@/components/glass-panel"

export default function AboutSection() {
  const features = [
    {
      title: "Complete San Diego Coverage",
      description: "From La Jolla to Chula Vista, we serve all of San Diego County",
      icon: Shield
    },
    {
      title: "100+ Five-Star Reviews",
      description: "Proven track record with 100% customer satisfaction guarantee",
      icon: Star
    },
    {
      title: "Complete Mobile Setup",
      description: "We bring our own water, power, and professional equipment",
      icon: Sparkles
    }
  ];

  const stats = [
    { number: "100+", label: "Happy Customers" },
    { number: "5+", label: "Years Experience" },
    { number: "24hr", label: "Response Time" },
    { number: "100%", label: "Satisfaction Rate" }
  ];

  const benefits = [
    "Fully Licensed & Insured for complete peace of mind",
    "Professional-grade equipment and premium products",
    "Certified ceramic coating specialists with advanced training",
    "Flexible scheduling including evenings and weekends"
  ];

  return (
    <section
      id="about"
      className="scroll-mt-24 relative"
      aria-label="About"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.55)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        
        {/* Main About Content */}
        <GlassPanel className="p-6 md:p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kadesmobile.jpg-scxW41uwz2ikUUzUCIvIURiBv3XwOs.jpeg"
              alt="Kade's Mobile Detailing"
              width={80}
              height={80}
              className="rounded-full shadow-md"
            />
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-white drop-shadow mb-3">
                Welcome to Kade's Mobile Detailing
              </h2>
              <p className="text-white/90 text-lg">
                Your Car, Our Canvas — Premium Mobile Detailing Across San Diego
              </p>
            </div>
          </div>
          
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            We bring premium mobile detailing directly to your doorstep, saving you time while delivering 
            showroom-quality results. From the gentlest wash to precise paint correction and ceramic coatings, 
            every vehicle receives meticulous care tailored to its unique needs.
          </p>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-emerald-300 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                    <p className="text-white/80 text-sm">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-emerald-300 mb-1">
                  {stat.number}
                </div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="border-t border-white/20 pt-6">
            <h3 className="text-xl font-semibold text-white drop-shadow mb-4">
              Why San Diego Chooses Kade's Mobile Detailing
            </h3>
            <ul className="grid md:grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0 mt-[2px]" />
                  <span className="text-white/90">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </GlassPanel>

        {/* Call to Action */}
        <GlassPanel className="p-6 md:p-8 text-center">
          <h3 className="text-xl md:text-2xl font-semibold text-white drop-shadow mb-3">
            Ready to Experience Premium Mobile Detailing?
          </h3>
          <p className="text-white/90 mb-6">
            Join hundreds of satisfied customers across San Diego County
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 shadow-lg"
            >
              <a href="tel:16197877150" aria-label="Call Kade's Mobile Detailing">
                <Phone className="w-4 h-4 mr-2" />
                Call (619) 787-7150
              </a>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="bg-white/20 text-white border-white/40"
            >
              <a href="#contact">Get Free Quote</a>
            </Button>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}