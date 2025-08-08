"use client"
import { useEffect, useState } from "react"
import { useFormState } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { submitContact } from "@/app/actions/submit-contact"
import { Phone, Send, CheckCircle, AlertCircle, User, Mail, Car, MessageSquare } from 'lucide-react'

export default function ContactForm() {
  const [state, formAction] = useFormState(submitContact, { ok: false, message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (state?.ok) {
      setIsSubmitting(false)
    }
  }, [state])

  const handleSubmit = async (formData) => {
    setIsSubmitting(true)
    formAction(formData)
  }

  return (
    <div className="relative">
      <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h3 className="text-2xl font-bold text-white drop-shadow mb-3">
            Get Your Free Quote
          </h3>
          <p className="text-white/80">
            Tell us about your vehicle and we'll provide a personalized quote within 24 hours
          </p>
        </div>

        <form action={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div className="group">
            <Label htmlFor="name" className="flex items-center gap-2 text-white font-medium mb-3">
              <User className="w-4 h-4 text-emerald-300" />
              Full Name
            </Label>
            <Input 
              id="name" 
              name="name" 
              placeholder="Enter your full name" 
              required 
              className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 focus:border-emerald-400 focus:ring-emerald-400 transition-all duration-200 h-12 text-base rounded-xl shadow-sm"
            />
          </div>

          {/* Email & Phone Row */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="group">
              <Label htmlFor="email" className="flex items-center gap-2 text-white font-medium mb-3">
                <Mail className="w-4 h-4 text-emerald-300" />
                Email Address
              </Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="you@example.com" 
                required 
                className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 focus:border-emerald-400 focus:ring-emerald-400 transition-all duration-200 h-12 text-base rounded-xl shadow-sm"
              />
            </div>
            <div className="group">
              <Label htmlFor="phone" className="flex items-center gap-2 text-white font-medium mb-3">
                <Phone className="w-4 h-4 text-emerald-300" />
                Phone Number
              </Label>
              <Input 
                id="phone" 
                name="phone" 
                type="tel" 
                placeholder="(619) 787-7150" 
                required 
                className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 focus:border-emerald-400 focus:ring-emerald-400 transition-all duration-200 h-12 text-base rounded-xl shadow-sm"
              />
            </div>
          </div>

          {/* Vehicle & Service Row */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="group">
              <Label htmlFor="vehicle" className="flex items-center gap-2 text-white font-medium mb-3">
                <Car className="w-4 h-4 text-emerald-300" />
                Vehicle Type
              </Label>
              <Input 
                id="vehicle" 
                name="vehicle" 
                placeholder="e.g., 2020 BMW X5, Tesla Model 3..." 
                className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 focus:border-emerald-400 focus:ring-emerald-400 transition-all duration-200 h-12 text-base rounded-xl shadow-sm"
              />
            </div>
            <div className="group">
              <Label htmlFor="service" className="flex items-center gap-2 text-white font-medium mb-3">
                <CheckCircle className="w-4 h-4 text-emerald-300" />
                Service Package
              </Label>
              <Select name="service">
                <SelectTrigger 
                  id="service" 
                  className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white focus:border-emerald-400 focus:ring-emerald-400 h-12 text-base rounded-xl shadow-sm"
                >
                  <SelectValue placeholder="Choose your service" />
                </SelectTrigger>
                <SelectContent className="bg-white/95 backdrop-blur-xl border-white/30 shadow-xl">
                  <SelectItem value="Bronze Detail">Bronze Detail - Starting at $199</SelectItem>
                  <SelectItem value="Silver Detail">Silver Detail - Starting at $264.99</SelectItem>
                  <SelectItem value="Gold Detail">Gold Detail - Starting at $349.99</SelectItem>
                  <SelectItem value="Diamond Detail">Diamond Detail - Starting at $499.99</SelectItem>
                  <SelectItem value="Ceramic Coating">Ceramic Coating - Custom Quote</SelectItem>
                  <SelectItem value="Other / Custom">Other / Custom Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Message Field */}
          <div className="group">
            <Label htmlFor="message" className="flex items-center gap-2 text-white font-medium mb-3">
              <MessageSquare className="w-4 h-4 text-emerald-300" />
              Tell Us About Your Vehicle & Preferences
            </Label>
            <Textarea 
              id="message" 
              name="message" 
              rows={5} 
              className="w-full bg-transparent backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 focus:border-emerald-400 focus:ring-emerald-400 transition-all duration-200 text-base rounded-xl shadow-sm resize-none"
              placeholder="Please share details about:&#10;• Vehicle year, make, model&#10;• Current condition & specific needs&#10;• Your location in San Diego County&#10;• Preferred date/time&#10;• Any special requests"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold h-12 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:transform-none"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Get My Free Quote
                </>
              )}
            </Button>
            
            <Button 
              asChild 
              variant="outline" 
              className="flex-1 sm:flex-initial bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 font-semibold h-12 rounded-xl backdrop-blur-sm transition-all duration-200 hover:shadow-lg"
            >
              <a href="tel:16197877150" className="flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                Call (619) 787-7150
              </a>
            </Button>
          </div>

          {state?.message && (
            <div 
              role="status" 
              className={`rounded-xl border p-4 text-sm font-medium backdrop-blur-sm transition-all duration-300 ${
                state.ok 
                  ? 'border-emerald-400/50 bg-emerald-600/20 text-emerald-100' 
                  : 'border-red-400/50 bg-red-600/20 text-red-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {state.ok ? (
                  <CheckCircle className="w-4 h-4 text-emerald-300" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-300" />
                )}
                {state.message}
              </div>
            </div>
          )}
        </form>

        {/* Trust Indicators */}
        <div className="mt-8 pt-6 border-t border-white/20">
          <div className="flex flex-wrap justify-center gap-6 text-white/70 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span>Free Quote</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span>24-Hour Response</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span>No Obligation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span>Fully Insured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
