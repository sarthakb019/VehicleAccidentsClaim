import { useEffect, useState } from 'react'

export default function Home6() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
      <div className={`min-h-[80vh] bg-white px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      {/* <div className={`min-h-[80vh] flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7', height: '80vh' }}> */}
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 
              className="leading-tight mb-4"
              // style={{
              //   fontFamily: '"Futura Bold", Sans-serif',
              //   fontSize: '100px',
              //   fontWeight: 700,
              //   lineHeight: '100px',
              //   color: '#2E5266'
              // }}
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: isMobile ? '36px' : '60px',
                fontWeight: 800,
                lineHeight: isMobile ? '38px' : '70px',
                color: '#2E5266'
              }}
            >
              Can I File a Motor Vehicle
              <br />
              Accident Lawsuit?
            </h1>
            <div style={{ backgroundColor: '#FFEB1B' }} className="w-full max-w-2xl mx-auto h-2 bg-[#ffff00] rounded-sm"></div>
          </div>
  
          {/* Main Content */}
          <div className="space-y-6 leading-relaxed">
            <p 
              style={{
                fontSize: isMobile ? '18px' : '18px',
                lineHeight: isMobile ? 'auto' : 'auto',
                fontFamily: '"Avenir Book", sans-serif',
                fontWeight: 400,
                color: '#2E5266',
                textAlign: isMobile ? 'center' : 'left'

              }}
            >
              If you've been involved in a motor vehicle accident, you have the option to file a lawsuit to hold the
              responsible party accountable. This could be a negligent driver, a vehicle manufacturer, or even a government
              entity responsible for poorly maintained roads. Here's how you can proceed:
            </p>
  
            <p 
              style={{
                fontSize: isMobile ? '18px' : '18px',
                lineHeight: isMobile ? '28px' : '35px',
                fontFamily: '"Avenir Book", sans-serif',
                fontWeight: 400,
                color: '#2E5266',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              You can file lawsuits against different parties depending on the circumstances:
            </p>
  
            {/* Bullet Points Section */}
            <div className="space-y-4 ml-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#00bcd4] rounded-full mt-2 flex-shrink-0"></div>
                <p 
                  style={{
                    fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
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
                    File a Lawsuit Against the Driver
                  </span>{" "}
                  – You can sue the at-fault driver for injuries caused in the accident, including medical expenses, lost wages, pain and suffering, and property damage.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#00bcd4] rounded-full mt-2 flex-shrink-0"></div>
                <p 
                  style={{
                    fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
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
                    File a Lawsuit Against the Vehicle Manufacturer
                  </span>{" "}
                  – If the accident was caused by a defective vehicle or part, you could sue the manufacturer for negligence and product liability.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#00bcd4] rounded-full mt-2 flex-shrink-0"></div>
                <p 
                  style={{
                    fontSize: isMobile ? '16px' : '16px',
                  lineHeight: isMobile ? 'auto' : 'auto',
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
                    File a Lawsuit Against the Government
                  </span>{" "}
                  – If the accident occurred due to hazardous road conditions, the local or state government could be liable for failing to maintain safe roadways.
                </p>
              </div>
            </div>
  
          </div>
        </div>
      </div>
    )
  }
