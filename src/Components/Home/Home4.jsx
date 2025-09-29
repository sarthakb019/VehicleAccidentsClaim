import { useEffect, useState } from 'react'

export default function Home4() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
      <div className={`min-h-screen px-4 md:px-8 lg:px-16 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#2E5266' }}>
        <div className="mx-auto max-w-7xl">
          {/* Main Header */}
          <div className="mb-12 text-center">
            <h1 
              className="leading-tight"
              // style={{
              //   fontFamily: '"Futura Bold", Sans-serif',
              //   fontSize: '100px',
              //   fontWeight: 700,
              //   lineHeight: '100px',
              //   color: '#FFFFFF'
              // }}
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: isMobile ? '36px' : '60px',
                fontWeight: 800,
                lineHeight: isMobile ? '38px' : '70px',
                color: '#FFFFFF'
              }}
            >
              Motor Vehicle Accident Lawsuit - <span style={{ color: '#FFEB1B' }}>Settlement Updates</span>
            </h1>
          </div>
  
          {/* First Update Section */}
          <div className="mb-12">
            <h2 
              className="mb-6 leading-tight"
              style={{
                fontFamily: '"Futura Bold", Sans-serif',
                fontSize: isMobile ? '22px' : '25px',
                fontWeight: 700,
                lineHeight: isMobile ? '24px' : '25px',
                color: '#FFEB1B',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              2025: Car Accident Settlement Overview
            </h2>
  
            <div className="space-y-4 leading-relaxed">
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                In 2025, settlements for car accident claims continue to vary widely depending on the severity of injuries, 
                fault determination, and insurance coverage. On average, car accident settlements involving injuries range 
                around $30,000, with minor injury claims typically settling between $3,000 and $15,000.
              </p>
  
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                More serious crashes, such as head-on collisions or those involving long-term hospitalization, can see 
                settlements exceeding $100,000 or even reach six figures. The timeline for settling car accident cases 
                usually spans from 12 to 36 months, depending on complexity and evidence disputes.
              </p>
            </div>
          </div>
  
          {/* Second Update Section */}
          <div className="mb-12">
            <h2 
              className="mb-6 leading-tight"
              style={{
                fontFamily: '"Futura Bold", Sans-serif',
                fontSize: isMobile ? '22px' : '25px',
                fontWeight: 700,
                lineHeight: isMobile ? '24px' : '25px',
                color: '#FFEB1B',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              2025: Truck Accident Settlement Trends
            </h2>
  
            <div className="space-y-4 leading-relaxed">
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                Truck accident settlements tend to be significantly larger than car cases due to the potential severity 
                of injuries and greater property damage. Moderate truck injury claims in 2025 often settle for amounts 
                between $50,000 and $200,000, especially when tied to commercial trucking companies.
              </p>
  
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                Cases involving catastrophic injuries or deaths can exceed $200,000, sometimes well into the high 
                six-figure range or more. Recent lawsuits often emphasize driver fatigue, regulatory compliance, and 
                trucking company accountability. Settlements in trucking accidents can also take several years to 
                resolve due to the complexity of the cases.
              </p>
            </div>
          </div>

          {/* Third Update Section */}
          <div className="mb-12">
            <h2 
              className="mb-6 leading-tight"
              style={{
                fontFamily: '"Futura Bold", Sans-serif',
                fontSize: isMobile ? '22px' : '25px',
                fontWeight: 700,
                lineHeight: isMobile ? '24px' : '25px',
                color: '#FFEB1B',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              2025: Motorcycle Accident Settlement Analysis
            </h2>
  
            <div className="space-y-4 leading-relaxed">
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                Motorcycle accident settlements typically are higher than those for car accidents, reflecting the 
                increased risk of serious injury in motorcycle crashes. The average motorcycle accident settlement 
                ranges from $66,000 to $185,000, with a median around $99,000.
              </p>
  
              <p 
                style={{
                  fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
                  fontFamily: '"Avenir Book", sans-serif',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                In some states like Indiana and Texas, settlements for catastrophic injuries have reached several 
                million dollars. Motorcycle claims often highlight negligence on the part of other vehicles or 
                dangerous road conditions. Like other MVAs, these cases can take anywhere from one to three years 
                to reach settlement, depending on the facts and jurisdiction.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  