// import { Youtube, Instagram } from "lucide-react"
// import Logo1 from "../../../src/Logo1.svg"
// import { Link } from "react-router-dom"
// import { useEffect, useState } from 'react'

// export default function Footter() {
//   const [isMobile, setIsMobile] = useState(false)

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768)
//     checkMobile()
//     window.addEventListener('resize', checkMobile)
//     return () => window.removeEventListener('resize', checkMobile)
//   }, [])
//   return (
//     <div className="bg-[#2E5266] text-white" style={{ paddingTop: '60px', paddingBottom: '60px' }}>
//       {/* Header Section */}
//       <div className="px-6 py-6 md:px-12 md:py-8 lg:px-16">
//         <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
//           {/* Logo and Title */}
//           <div className="flex items-center gap-4">
//           <img src={Logo1} alt="Logo" className="h-8 lg:h-10" />

//           </div>

//           {/* Mission Statement */}
//           <div className="flex-1 lg:max-w-md lg:mx-8">
//             <p style={{
//               fontFamily: '"Futura Book", Sans-serif',
//               fontSize: isMobile ? '16px' : '18px',
//               fontWeight: 500,
//               lineHeight: '1.5em',
//               textAlign: isMobile ? 'center' : 'left'
//             }}>
//               Being in a motor vehicle accident can be life-changing. But you don’t have to go through it alone. Our team is committed to fighting for your rights and securing the settlement you need to move forward. 
//             </p>
//           </div>

//           {/* Get in Touch Button */}
//           {/* <button className="bg-[#FFEB1B] text-black px-6 py-3 font-semibold hover:bg-[#FFEB1B]/80 transition-colors self-start lg:self-center">
//           Start Your Claim 
//           </button> */}
//           <Link 
//               to="/contactus" 
//               onClick={() => window.scrollTo(0, 0)}
//               style={{color: '#2E5266 !important'}}
//               className="bg-[#FFEB1B] text-[#2E5266] px-6 py-3 font-semibold hover:bg-[#FFEB1B]/80 transition-colors self-start lg:self-center no-underline"
//             >
//               Start Your Claim 
//             </Link>
//         </div>
//       </div>

//       {/* Divider Line */}
//       <div className="border-t border-white/20 mx-6 md:mx-12 lg:mx-16"></div>

//       {/* Bottom Logo and Copyright */}
      
//     </div>
//   )
// }


import { Youtube, Instagram } from "lucide-react"
import Logo1 from "../../../src/Logo1.svg"
import { Link } from "react-router-dom"
import { useEffect, useState } from 'react'

export default function Footter() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div className={`bg-[#2E5266] text-white px-4 md:px-8 lg:px-16 ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      {/* Header Section */}
      <div className="">
        <div
          className={`flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 ${
            isMobile ? "items-center text-center" : ""
          }`}
        >
          {/* Logo */}
          <div className={`flex items-center gap-4 ${isMobile ? "justify-center" : ""}`}>
            <img src={Logo1} alt="Logo" className="h-8 lg:h-10" />
          </div>

          {/* Mission Statement */}
          <div className="flex-1 lg:max-w-md lg:mx-8">
            <p
              style={{
                fontFamily: '"Futura Book", Sans-serif',
                fontSize: isMobile ? '16px' : '18px',
                fontWeight: 500,
                lineHeight: '1.5em',
                textAlign: isMobile ? 'center' : 'left',
              }}
            >
              Being in a motor vehicle accident can be life-changing. But you don’t have to go through it alone. Our team is committed to fighting for your rights and securing the settlement you need to move forward. 
            </p>
          </div>

          {/* Get in Touch Button */}
          <Link
            to="/contact"
            onClick={() => window.scrollTo(0, 0)}
            className={`bg-[#FFEB1B] text-[#2E5266] px-6 py-3 font-semibold hover:bg-[#FFEB1B]/80 transition-colors no-underline ${
              isMobile ? "self-center mt-4" : "self-start lg:self-center"
            }`}
          >
            Start Your Claim
          </Link>
        </div>
      </div>

      {/* Divider Line */}
      <div className="border-t border-white/20"></div>
      {/* Legal Links */}
      <div className="mt-6">
        <div
          className={
            isMobile
              ? "flex flex-col items-center gap-2"
              : "flex justify-end items-center gap-6"
          }
        >
          <Link
            to="/disclaimer"
            onClick={() => window.scrollTo(0, 0)}
             style={{ fontFamily: 'Inter, sans-serif' }}
            className="text-white hover:underline no-underline"
          >
            Disclaimer
          </Link>
          <Link
            to="/privacy-policy"
            onClick={() => window.scrollTo(0, 0)}
             style={{ fontFamily: 'Inter, sans-serif' }}
            className="text-white hover:underline no-underline"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}
