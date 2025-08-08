import { Star, Quote, CheckCircle } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: "Michael Rodriguez",
      rating: 5,
      text: "Kade's team did an incredible job on my BMW! The ceramic coating looks amazing and the mobile service saved me so much time. Highly recommended!",
      service: "Ceramic Coating",
      location: "La Jolla, CA"
    },
    {
      name: "Sarah Thompson",
      rating: 5,
      text: "Best detailing service in San Diego! They came to my office and my car looked brand new when I got back. Professional and thorough work.",
      service: "Diamond Detail",
      location: "Downtown SD"
    },
    {
      name: "David Chen",
      rating: 5,
      text: "Amazing attention to detail and customer service. The paint correction on my truck was flawless. Will definitely be using them again!",
      service: "Paint Correction",
      location: "Carlsbad, CA"
    }
  ]

  return (
    <section 
      className="relative scroll-mt-24"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Glass overlay */}
      <div className="relative bg-white/5 backdrop-blur-xl border-y border-white/20">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600/20 border border-emerald-400/30 mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-emerald-300 text-sm font-medium">100+ Five-Star Reviews</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-6">
              What Our Customers Say
            </h2>
            <p className="text-white/80 max-w-3xl mx-auto text-lg leading-relaxed">
              Don't just take our word for it — see what San Diego drivers are saying about our premium mobile detailing services
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-2xl hover:bg-white/15 hover:border-white/30 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Decorative gradient border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="relative">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-emerald-300/40 mb-4" />
                    <p className="text-white/90 leading-relaxed text-base">
                      "{testimonial.text}"
                    </p>
                  </div>

                  {/* Customer Info */}
                  <div className="border-t border-white/10 pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-semibold text-white text-lg mb-1">
                          {testimonial.name}
                        </div>
                        <div className="text-white/60 text-sm mb-2">
                          {testimonial.location}
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/80 text-white text-xs font-medium">
                          <CheckCircle className="w-3 h-3" />
                          {testimonial.service}
                        </div>
                      </div>
                      
                      {/* Verified badge */}
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-emerald-600/20 border-2 border-emerald-400/40 flex items-center justify-center mb-2">
                          <CheckCircle className="w-6 h-6 text-emerald-300" />
                        </div>
                        <div className="text-xs text-emerald-300 font-medium">
                          Verified
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-block rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-xl">
              <h3 className="text-xl font-semibold text-white mb-4">
                Ready to Experience the Difference?
              </h3>
              <p className="text-white/80 mb-6">
                Join hundreds of satisfied customers across San Diego County
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="tel:16197877150"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Call (619) 787-7150
                </a>
                <a 
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 hover:border-white/30 transition-all duration-200"
                >
                  Get Free Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}