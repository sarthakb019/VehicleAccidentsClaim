import Img1 from '../../MVAAU1.png'
import { useEffect, useState } from 'react'

export default function AboutUs1() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
      <div className={`min-h-screen flex items-center justify-center p-4 md:p-8 ${isMobile ? 'py-12' : 'py-4 md:py-8'}`} style={{ backgroundColor: '#f5f6f7' }}>
      {/* // <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7' }}>
      // <div className={`min-h-[80vh] flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7', height: '80vh' }}> */}
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content Section */}
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 
                className="leading-tight"
                // style={{
                //   fontFamily: '"Futura Bold", Sans-serif',
                //   fontSize: '25px',
                //   fontWeight: 700,
                //   lineHeight: '0px',
                //   color: '#2E5266'
                // }}
                // style={{
                //   fontFamily: '"Inter", sans-serif',
                //   fontSize: '18px',
                //   fontWeight: 600,
                //   lineHeight: '0px',
                //   color: '#2E5266',
                //   textAlign: isMobile ? 'center' : 'left'
                // }}
                style={{
                  display: 'block',
                  fontFamily: '"Inter", sans-serif',
                  fontSize: isMobile ? '14px' : '25px',
                  fontWeight: 600,
                  lineHeight: isMobile ? '18px' : '35px',
                  color: '#2E5266',
                  marginBottom: '0px',
                  textAlign: isMobile ? 'center' : 'left'
                }}
              >
                About Us
              </h1>
              <div className="relative">
                <h2 
                  className="leading-tight"
                  // style={{
                  //   fontFamily: '"Futura Bold", Sans-serif',
                  //   fontSize: '100px',
                  //   fontWeight: 700,
                  //   lineHeight: '100px',
                  //   color: '#2E5266'
                  // }}
                  // style={{
                  //   fontFamily: '"Inter", sans-serif',
                  //   fontSize: isMobile ? '70px' : '60px',
                  //   fontWeight: 900,
                  //   lineHeight: isMobile ? '70px' : '70px',
                  //   color: '#2E5266',
                  //   textAlign: isMobile ? 'center' : 'left'
                  // }}
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '70px' : '100px',
                    fontWeight: 900,
                    lineHeight: isMobile ? '70px' : '100px',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left',
                    margin: 0,
                    
                  }}
                >
                  Our
                  <br />
                  <span style={{ marginBottom: '16px', display: 'inline-block' }}>Mission</span>
                </h2>
                <div className="absolute bottom-0 left-0 w-full h-2 bg-[#FFEB1B] transform translate-y-2"></div>
              </div>
            </div>
  
            <p 
              className="max-w-lg"
              style={{
                fontSize: isMobile ? '16px' : '18px',
                lineHeight: isMobile ? '28px' : 'auto',
                display: 'block',
                fontFamily: '"Avenir Book", sans-serif',
                fontWeight: 400,
                color: '#2E5266',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              Helping victims of motor vehicle accidents by providing the support, guidance, and resources they need to secure fair settlements and justice. 
            </p>
  
            {/* <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="px-8 py-4 transition-colors duration-200"
                style={{
                  backgroundColor: '#FFEB1B',
                  color: '#2E5266',
                  fontFamily: '"Inter", sans-serif',
                  fontSize: '23px',
                  fontWeight: 700
                }}
              >
                About us
              </button>
              <button 
                className="px-8 py-4 text-lg font-semibold transition-colors duration-200"
                style={{
                  backgroundColor: '#2E5266',
                  color: '#FFEB1B'
                }}
              >
                Get Legal Help
              </button>
            </div> */}
          </div>
  
          {/* Right Image Section */}
          <div className="relative">
            <div className="relative">
              <img
                src={Img1}
                alt="Diverse group of survivors and community members standing together"
                className="w-full h-auto rounded-lg"
              />
  
              {/* Circular Logo Overlay */}
              
            </div>
          </div>
        </div>
      </div>
    )
  }
  