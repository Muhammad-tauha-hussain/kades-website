"use client"

import { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle, Clock, MapPin, Shield, Star, Droplets, Car } from 'lucide-react'

export default function FAQ() {
  const [openItems, setOpenItems] = useState(new Set([0])) // First item open by default

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  const faqs = [
    {
      icon: MapPin,
      question: "Do you really come to my location?",
      answer: "Absolutely! We bring everything we need directly to you - our own water supply, power equipment, and professional tools. Whether you're at home, work, or anywhere in San Diego County, we'll set up and detail your vehicle on-site. No need to drive anywhere or wait around at a shop."
    },
    {
      icon: Clock,
      question: "How long does a mobile detailing service take?",
      answer: "Service time varies by package: Bronze Details take 2-3 hours, Silver Details 3-4 hours, Gold Details 4-6 hours, and Diamond Details with paint correction can take 6-8 hours. Ceramic coating services typically require 1-2 days depending on the prep work needed. We'll give you an accurate time estimate when booking."
    },
    {
      icon: Droplets,
      question: "What's included in ceramic coating service?",
      answer: "Our ceramic coating service includes thorough paint decontamination, clay bar treatment, paint correction (if needed), surface preparation, professional-grade ceramic coating application, and curing time. The coating provides 2-5 years of protection against UV rays, water spots, bird droppings, and makes washing much easier. We offer different coating tiers based on durability and gloss level."
    },
    {
      icon: Star,
      question: "What makes Kade's different from other detailing services?",
      answer: "We're fully insured, have 100+ five-star reviews, and specialize in premium mobile service. Our technicians are trained in paint correction and ceramic coating application. We use professional-grade products, provide transparent pricing, and guarantee our work. Plus, we bring everything to you - no dropping off your car or disrupting your day."
    },
    {
      icon: Car,
      question: "What types of vehicles do you service?",
      answer: "We detail all types of vehicles: cars, trucks, SUVs, motorcycles, boats, RVs, trailers, and commercial vehicles. Each vehicle type may have different pricing based on size and complexity. We have experience with luxury vehicles, classics, and everyday drivers. Just let us know what you drive when booking."
    },
    {
      icon: Shield,
      question: "Are you insured and what if something goes wrong?",
      answer: "Yes, we're fully insured and bonded for your peace of mind. While damage is extremely rare due to our careful processes, we carry comprehensive liability insurance. We also guarantee our work - if you're not completely satisfied, we'll make it right. Our experienced technicians follow strict protocols to protect your vehicle."
    },
    {
      question: "How much does mobile detailing cost?",
      answer: "Pricing varies by service and vehicle size. Bronze Details start at $199 for sedans, Silver at $264.99, Gold at $349.99, and Diamond at $499.99. SUVs and larger vehicles are typically $25-50 more. Ceramic coating is custom quoted based on your vehicle and desired protection level. We provide free, no-obligation quotes."
    },
    {
      question: "How do I prepare for your arrival?",
      answer: "Very simple preparation: park your vehicle in an accessible area (driveway, parking lot), ensure we have access to electricity within 100 feet, and remove personal items from the interior. We bring our own water and all equipment. If you're in an apartment complex, just let us know about any access requirements when booking."
    },
    {
      question: "Do you work in all weather conditions?",
      answer: "We work in most conditions but may reschedule for heavy rain, extreme heat (over 100°F), or high winds for quality and safety reasons. San Diego's great weather means we rarely have to postpone! We'll always communicate with you in advance if weather might affect your appointment and work with your schedule to reschedule."
    },
    {
      question: "How often should I get my car detailed?",
      answer: "For regular maintenance, we recommend Bronze or Silver details every 2-3 months. Gold details with longer-lasting protection can go 4-6 months between services. If you get ceramic coating, you may only need maintenance washes every 6-12 months. We'll provide personalized recommendations based on your driving habits and parking conditions."
    }
  ]

  return (
    <section 
      className="relative scroll-mt-24"
      style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.75)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Glass overlay */}
      <div className="relative bg-white/5 backdrop-blur-xl border-y border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-16 md:py-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600/20 border border-emerald-400/30 mb-6">
              <HelpCircle className="w-4 h-4 text-emerald-300" />
              <span className="text-emerald-300 text-sm font-medium">Got Questions?</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
              Everything you need to know about our mobile detailing services in San Diego
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openItems.has(index)
              const Icon = faq.icon
              
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-lg hover:bg-white/15 hover:border-white/30 transition-all duration-300"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full text-left p-6 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-emerald-400/50 rounded-2xl"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4 flex-1 pr-4">
                      {Icon && (
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-600/20 border border-emerald-400/30 flex items-center justify-center">
                          <Icon className="w-5 h-5 text-emerald-300" />
                        </div>
                      )}
                      <h3 className="text-white font-semibold text-lg leading-relaxed">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-white" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-white" />
                      )}
                    </div>
                  </button>
                  
                  {/* Answer */}
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6">
                      <div className="border-t border-white/10 pt-4 pl-14">
                        <p className="text-white/90 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-block rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-xl">
              <h3 className="text-xl font-semibold text-white mb-4">
                Still Have Questions?
              </h3>
              <p className="text-white/80 mb-6">
                We're here to help! Give us a call or send a message for personalized answers.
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
                  Send a Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}