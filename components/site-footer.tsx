// export default function SiteFooter() {
//   return (
//     <footer className="border-t border-white/20 bg-black/40 backdrop-blur-xl text-white">
//       <div className="max-w-6xl mx-auto px-4 py-8 text-sm">
//         <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
//           <div className="font-medium">Kade&apos;s Mobile Detailing</div>
//           <div>San Diego, CA</div>
//           <a className="underline" href="tel:16197877150">
//             (619) 787-7150
//           </a>
//           <div className="md:ml-auto flex gap-4">
//             <a
//               className="underline"
//               href="https://www.instagram.com/mobiledetailsandiego/"
//               target="_blank"
//               rel="noreferrer"
//             >
//               Instagram
//             </a>
//             <a
//               className="underline"
//               href="https://www.facebook.com/KadesMobileDetailing/"
//               target="_blank"
//               rel="noreferrer"
//             >
//               Facebook
//             </a>
//           </div>
//         </div>
//         <div className="mt-4 opacity-80">
//           © {new Date().getFullYear()} Kade&apos;s Mobile Detailing. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   )
// }


import { MapPin, Phone, Instagram, Facebook } from 'lucide-react'

export default function SiteFooter() {
  return (
    <footer className="relative">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/carbgka.jpg-wjg2eo1HxidYSaUkf59wBgNs3BWENP.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Glass panel overlay */}
      <div className="relative border-t border-white/20 bg-white/5 backdrop-blur-xl text-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Main footer content */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kadesmobile.jpg-scxW41uwz2ikUUzUCIvIURiBv3XwOs.jpeg"
                  alt="Kade's Mobile Detailing"
                  width={48}
                  height={48}
                  className="rounded-full shadow-lg"
                />
                <h3 className="text-xl font-bold text-white drop-shadow">
                  Kade's Mobile Detailing
                </h3>
              </div>
              <p className="text-white/80 leading-relaxed">
                San Diego's premier mobile detailing service. We bring professional ceramic coating and detailing directly to your location.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-emerald-300 drop-shadow">
                Get In Touch
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/90">
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <a 
                    href="tel:16197877150" 
                    className="hover:text-emerald-300 transition-colors duration-200"
                  >
                    (619) 787-7150
                  </a>
                </div>
                <div className="flex items-center gap-3 text-white/90">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  <span>San Diego County, CA</span>
                </div>
              </div>
            </div>

            {/* Services & Social */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-emerald-300 drop-shadow">
                Follow Us
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/mobiledetailsandiego/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-200 text-white/90 hover:text-white"
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm">Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/KadesMobileDetailing/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-200 text-white/90 hover:text-white"
                >
                  <Facebook className="w-4 h-4" />
                  <span className="text-sm">Facebook</span>
                </a>
              </div>
              
              {/* Key services */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs bg-emerald-600/80 text-white rounded-full">
                    Mobile Detailing
                  </span>
                  <span className="px-3 py-1 text-xs bg-emerald-600/80 text-white rounded-full">
                    Ceramic Coating
                  </span>
                  <span className="px-3 py-1 text-xs bg-emerald-600/80 text-white rounded-full">
                    Paint Correction
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-white/70 text-sm">
                © {new Date().getFullYear()} Kade's Mobile Detailing. All rights reserved.
              </div>
              <div className="flex items-center gap-6 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  Fully Insured
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  100+ 5-Star Reviews
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}