// import Image from "next/image"
import { useEffect, useState } from 'react'
import Frame from '../../Frame.png'

export default function Home3() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  return (
    <div className={`min-h-screen bg-white px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Takeaways Box */}
            <div className="border-2 border-[#FFEB1B] bg-white p-4">
              <h3 
                className="mb-3 leading-tight border-b-4 border-yellow-400 pb-2"
                style={{
                  fontFamily: '"Futura Bold", Sans-serif',
                  fontSize: isMobile ? '22px' : '25px',
                  fontWeight: 700,
                  lineHeight: isMobile ? '24px' : '25px',
                  color: '#2E5266'
                }}
              >
                Key Takeaways
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: '#2E5266' }}>•</span>
                  <span 
                    style={{
                      fontSize: isMobile ? '16px' : '16px',
                      lineHeight: isMobile ? 'auto' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    In the first quarter of 2025, approximately 8,055 traffic fatalities were reported in the United States (NHTSA). 
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: '#2E5266' }}>•</span>
                  <span 
                    style={{
                      fontSize: '16px',
                      lineHeight: 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Every year, over 6 million motor vehicle accidents are reported, leading to serious injuries and fatalities. 
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: '#2E5266' }}>•</span>
                  <span 
                    style={{
                      fontSize: isMobile ? '16px' : '16px',
                      lineHeight: isMobile ? 'auto' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Victims of motor vehicle accidents can file lawsuits against negligent drivers, vehicle manufacturers, or government entities responsible for unsafe road conditions. 
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: '#2E5266' }}>•</span>
                  <span 
                    style={{
                     fontSize: isMobile ? '16px' : '16px',
                      lineHeight: isMobile ? 'auto' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Lawsuits can help victims seek justice, cover medical expenses, lost wages, and other damages. 
                  </span>
                </li>
              </ul>
            </div>

            {/* Main Content */}
            <div className="space-y-4">
              {/* <p 
                className="leading-relaxed"
                style={{
                  fontSize: '18px',
                  lineHeight: 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#2E5266'
                }}
              >
                Since Uber's founding in 2009, thousands of individuals have come forward with allegations of sexual assault
                that occurred while they were using the rideshare company's services, either as passengers or drivers.
                After similar cases began to pile up, a panel of judges decided in October 2023 to consolidate federal
                cases against Uber into a multi-district litigation, or MDL, for pre-trial proceedings to save court
                resources. The MDL is pending before U.S. District Judge Charles Breyer of the Northern District of
                California.
              </p> */}

              <h1 
                className="mt-8 mb-4 leading-tight"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: isMobile ? '36px' : '60px',
                  fontWeight: 800,
                  lineHeight: isMobile ? '38px' : '70px',
                  color: '#2E5266',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                Motor Vehicle Accident Lawsuit Allegations
              </h1>

              <p 
                className="mb-6 leading-relaxed"
                style={{
                  fontSize: isMobile ? '18px' : '18px',
                  lineHeight: isMobile ? '28px' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#2E5266',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                Most cases in motor vehicle accident lawsuits focus on the following:
              </p>

                             {/* Numbered Points */}
               <div className="space-y-4">
                 <div className="flex items-start">
                   <div className="rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0" style={{ background: '#2E5266', color: '#FFFFFF' }}>
                     1
                   </div>
                   <div 
                     style={{
                       fontSize: '16px',
                       lineHeight: 'auto',
                       fontFamily: '"Avenir Book", sans-serif',
                       fontWeight: 400,
                       color: '#2E5266'
                     }}
                   >
                     <span 
                       style={{
                         fontFamily: '"Futura Bold", Sans-serif',
                         fontWeight: 700
                       }}
                     >
                       Negligent Driving
                     </span>{" "}
                     – Lawsuits often claim that the accident was caused by a driver's failure to follow traffic laws or engage in reckless driving. Victims may seek compensation for injuries, property damage, and emotional distress.
                   </div>
                 </div>

                 <div className="flex items-start">
                   <div className="rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0" style={{ background: '#2E5266', color: '#FFFFFF' }}>
                     2
                   </div>
                   <div 
                     style={{
                       fontSize: '16px',
                       lineHeight: 'auto',
                       fontFamily: '"Avenir Book", sans-serif',
                       fontWeight: 400,
                       color: '#2E5266'
                     }}
                   >
                     <span 
                       style={{
                         fontFamily: '"Futura Bold", Sans-serif',
                         fontWeight: 700
                       }}
                     >
                       Vehicle Defects
                     </span>{" "}
                     – Plaintiffs may file lawsuits against vehicle manufacturers for defects such as faulty airbags, brakes, or tires that contributed to the accident. Companies can be held accountable for failing to ensure their vehicles are safe for use.
                   </div>
                 </div>

                 <div className="flex items-start">
                   <div className="rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0" style={{ background: '#2E5266', color: '#FFFFFF' }}>
                     3
                   </div>
                   <div 
                     style={{
                       fontSize: '16px',
                       lineHeight: 'auto',
                       fontFamily: '"Avenir Book", sans-serif',
                       fontWeight: 400,
                       color: '#2E5266'
                     }}
                   >
                     <span 
                       style={{
                         fontFamily: '"Futura Bold", Sans-serif',
                         fontWeight: 700
                       }}
                     >
                       Poor Road Conditions
                     </span>{" "}
                     – Lawsuits can also arise from accidents caused by hazardous or poorly maintained roadways, such as potholes, inadequate signage, or missing barriers. Local governments or road maintenance contractors may be held liable for not addressing these dangers.
                   </div>
                 </div>
               </div>

                             {/* Infographic */}
               <div className="mt-8">
                 {/* <div className="border-2 border-gray-800 bg-blue-100 p-6">
                   <h3 
                     className="mb-4 leading-tight"
                     style={{
                       fontFamily: '"Futura Bold", Sans-serif',
                       fontSize: isMobile ? '22px' : '25px',
                       fontWeight: 700,
                       lineHeight: isMobile ? '24px' : '25px',
                       color: '#2E5266'
                     }}
                   >
                     Overview of Motor Vehicle Accident Lawsuits
                   </h3>
                   <p 
                     className="mb-4"
                     style={{
                       fontSize: isMobile ? '18px' : '18px',
                       lineHeight: isMobile ? '28px' : 'auto',
                       fontFamily: '"Avenir Book", sans-serif',
                       fontWeight: 400,
                       color: '#2E5266'
                     }}
                   >
                     Motor vehicle accident lawsuits address various causes of accidents and seek justice for victims who have suffered injuries, property damage, and emotional distress.
                   </p>
                   <div className="grid grid-cols-3 gap-4 mb-4">
                     <div className="text-center">
                       <div className="bg-red-500 text-white p-3 rounded mb-2">
                         <span 
                           style={{
                             fontFamily: '"Futura Bold", Sans-serif',
                             fontSize: '18px',
                             fontWeight: 700,
                             color: '#FFFFFF'
                           }}
                         >
                           Driver Negligence
                         </span>
                       </div>
                       <p 
                         style={{
                           fontSize: '16px',
                           lineHeight: '24px',
                           fontFamily: '"Avenir Book", sans-serif',
                           fontWeight: 400,
                           color: '#2E5266'
                         }}
                       >
                         Reckless driving and traffic violations
                       </p>
                     </div>
                     <div className="text-center">
                       <div className="bg-yellow-500 text-white p-3 rounded mb-2">
                         <span 
                           style={{
                             fontFamily: '"Futura Bold", Sans-serif',
                             fontSize: '18px',
                             fontWeight: 700,
                             color: '#FFFFFF'
                           }}
                         >
                           Vehicle Defects
                         </span>
                       </div>
                       <p 
                         style={{
                           fontSize: '16px',
                           lineHeight: '24px',
                           fontFamily: '"Avenir Book", sans-serif',
                           fontWeight: 400,
                           color: '#2E5266'
                         }}
                       >
                         Faulty brakes, airbags, and tires
                       </p>
                     </div>
                     <div className="text-center">
                       <div className="bg-blue-500 text-white p-3 rounded mb-2">
                         <span 
                           style={{
                             fontFamily: '"Futura Bold", Sans-serif',
                             fontSize: '18px',
                             fontWeight: 700,
                             color: '#FFFFFF'
                           }}
                         >
                           Road Hazards
                         </span>
                       </div>
                       <p 
                         style={{
                           fontSize: '16px',
                           lineHeight: '24px',
                           fontFamily: '"Avenir Book", sans-serif',
                           fontWeight: 400,
                           color: '#2E5266'
                         }}
                       >
                         Poor maintenance and dangerous conditions
                       </p>
                     </div>
                   </div>
                   <p 
                     style={{
                       fontSize: '18px',
                       lineHeight: 'auto',
                       fontFamily: '"Avenir Book", sans-serif',
                       fontWeight: 400,
                       color: '#2E5266'
                     }}
                   >
                     These lawsuits help victims seek compensation for medical expenses, lost wages, property damage, and other damages resulting from motor vehicle accidents caused by negligence or defective products.
                   </p>
                 </div> */}
                 <img src={Frame} alt="Infographic: Overview of Motor Vehicle Accident Lawsuits" className="w-full h-auto rounded-lg" />

               </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Last Date Modified */}
            <div className="flex">
              <div className="p-3 flex-1 text-center" style={{ background: '#2E5266' }}>
                <div 
                  style={{
                    fontFamily: '"Futura Bold", Sans-serif',
                    fontSize: isMobile ? '18px' : '18px',
                    fontWeight: 700,
                    lineHeight: isMobile ? '24px' : '25px',
                    color: '#FFFFFF'
                  }}
                >
                  Last Date Modified
                </div>
              </div>
              <div className="p-3 flex-1 text-center" style={{ background: '#FFEB1B' }}>
                <div 
                  style={{
                    fontSize: isMobile ? '18px' : '18px',
                    lineHeight: isMobile ? '28px' : 'auto',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 400,
                    color: '#2E5266'
                  }}
                >
                  August 22, 2025
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div>
              <h3 
                className="mb-4 leading-tight"
                style={{
                  fontFamily: '"Futura Bold", Sans-serif',
                  fontSize: isMobile ? '22px' : '25px',
                  fontWeight: 700,
                  lineHeight: isMobile ? '24px' : '25px',
                  color: '#2E5266'
                }}
              >
                Table of Contents
              </h3>
              <ul className="space-y-2">
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Motor Vehicle Accident Lawsuit: Overview
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Key Takeaways
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Motor Vehicle Accident Lawsuit Allegations
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Motor Vehicle Accident Lawsuit Settlement Update
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Can I File a Motor Vehicle Accident Lawsuit?
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Steps to File a Motor Vehicle Accident Lawsuit
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    FAQs on Filing a Motor Vehicle Accident Lawsuit
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Want to Speak with a Lawyer?
                  </a>
                </li>
              </ul>
            </div>

            {/* Related Pages */}
            {/* <div>
              <h3 
                className="bg-blue-800 text-white p-3 text-center"
                style={{
                  fontFamily: '"Futura Bold", Sans-serif',
                  fontSize: isMobile ? '22px' : '25px',
                  fontWeight: 700,
                  lineHeight: isMobile ? '24px' : '25px',
                  color: '#FFFFFF'
                }}
              >
                Related Pages
              </h3>
              <ul className="border border-gray-300 divide-y divide-gray-300">
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Hiring an Uber or Lyft Sexual Assault Lawyer
                  </a>
                </li>
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Uber Sexual Assault Lawsuit
                  </a>
                </li>
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Lyft Sexual Assault Lawsuit
                  </a>
                </li>
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Rideshare Sexual Assault Statistics
                  </a>
                </li>
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    What to Do if You've Experienced Rideshare Sexual Assault
                  </a>
                </li>
                <li className="p-3">
                  <a 
                    href="#" 
                    className="hover:underline"
                    style={{
                      fontSize: isMobile ? '18px' : '18px',
                      lineHeight: isMobile ? '28px' : 'auto',
                      fontFamily: '"Avenir Book", sans-serif',
                      fontWeight: 400,
                      color: '#2E5266'
                    }}
                  >
                    Are Ubers Safe?
                  </a>
                </li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  )
}
