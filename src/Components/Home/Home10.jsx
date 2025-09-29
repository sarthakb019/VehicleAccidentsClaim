import Img1 from '../../../src/MVAAU5.png';
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"

export default function Home10() {
    const [isMobile, setIsMobile] = useState(false)
const navigate = useNavigate()
    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
      // <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-white">
      // <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7' }}>
          <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7' }}>
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* <h1 
                className="leading-tight"
                style={{
                  fontFamily: '"Futura Bold", Sans-serif',
                  fontSize: '25px',
                  fontWeight: 700,
                  lineHeight: '0px',
                  color: '#2E5266'
                }}
              >
                About Us
              </h1> */}
              <div className="relative">
                <h2 
                  className="leading-tight relative z-10"
                  // style={{
                  //   fontFamily: '"Futura Bold", Sans-serif',
                  //   fontSize: '100px',
                  //   fontWeight: 700,
                  //   lineHeight: '100px',
                  //   color: '#2E5266'
                  // }}
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '70px' : '100px',
                    fontWeight: 900,
                    lineHeight: isMobile ? '70px' : '100px',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left'
                  }}
                >
                  Want To
                  <br />
                  Speak With
                  <br />
                  A Lawyer?
                </h2>
                <div className="absolute bottom-0 left-0 w-full h-2 bg-[#FFEB1B] transform translate-y-4 z-0"></div>
              </div>
            </div>

            <p 
              className="max-w-lg"
              // style={{
              //   fontSize: isMobile ? '18px' : '21px',
              //   lineHeight: isMobile ? '28px' : '35px',
              //   display: 'block',
              //   fontFamily: '"Avenir Book", sans-serif',
              //   fontWeight: 400,
              //   color: '#2E5266',
              //   textAlign: isMobile ? 'center' : 'left'
              // }}
              style={{
              fontFamily: '"K2D", sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              fontStyle: 'normal',
              lineHeight: 'auto',
              letterSpacing: '0',
              display: 'block',
              color: '#2E5266',
              textAlign: isMobile ? 'center' : 'left'
            }}
            >
              Understand your legal rights and options as a victim of a motor vehicle accident. Speak with an experienced attorney today to learn more about your case and how we can help. 
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start justify-center sm:justify-start">
            <button
              className="transition-all duration-300 relative overflow-hidden"
              style={{
                backgroundColor: '#2E5266',
                color: '#f5f6f7',
                border: '2px solid transparent',
                borderRadius: '8px',
                width: isMobile ? '80%' : '200px',
                height: isMobile ? '60px' : '70px',
                fontSize: isMobile ? '16px' : '18px',
                fontWeight: 700,
                fontFamily: '"Inter", sans-serif'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#2E5266';
                e.target.style.color = '#FFEB1B';
                e.target.style.borderColor = '#FFEB1B';
                e.target.style.boxShadow = '0 0 20px rgba(235,255,2,0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#2E5266';
                e.target.style.color = '#f5f6f7';
                e.target.style.borderColor = 'transparent';
                e.target.style.boxShadow = 'none';
              }}
              onClick={() => navigate('/contact')}
            >
              Learn More
            </button>
            {/* <button 
                className="px-8 py-4 text-lg font-semibold transition-colors duration-200"
                style={{
                  backgroundColor: '#2E5266',
                  color: '#FFEB1B'
                }}
              >
                Get Legal Help
              </button> */}
          </div>
          </div>

          {/* Right Image Section */}
          <div className="relative">
            <div className="relative">
              {/* <img
                src="https://plus.unsplash.com/premium_photo-1661715812379-23d652805042?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Diverse group of survivors and community members standing together"
                className="w-full h-auto rounded-lg"
              /> */}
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
  