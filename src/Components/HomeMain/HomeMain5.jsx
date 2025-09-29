import Img1 from "../../../src/MVAHM5.png";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomeMain5() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleGetToDetailPage = () => {
    navigate('/motor-vehicle-accident-claims');
  };
  
  return (
    // <div className="min-h-screen flex items-center justify-center p-4 md:p-8" style={{ backgroundColor: '#f5f6f7' }}>
    <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7' }}>
      {/* //   <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`}
      // style={{ backgroundColor: '#f5f6f7', height: isMobile ? '100vh' : '80vh' }}> */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Left Content Section */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 
              className="leading-tight"
              // style={{
              //   fontFamily: '"Inter", sans-serif',
              //   fontSize: isMobile ? '14px' : '18px',
              //   fontWeight: 600,
              //   lineHeight: isMobile ? '18px' : '22px',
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
                marginBottom: isMobile ? '0px' : '2px',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              About
            </h1>
            <div className="relative">
              <h2 
                className="leading-tight"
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
                  margin: 0
                }}
              >
                Vehicle
                <br />
                <span style={{ marginBottom: '16px', display: 'inline-block' }}>Accidents Claims</span>
              </h2>
              <div className="absolute bottom-0 left-0 w-full h-2 bg-[#FFEB1B] transform translate-y-2"></div>
            </div>
          </div>

          <p 
            className="max-w-lg"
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
            We're committed to helping victims of motor vehicle accidents claim their rights and secure the settlement they deserve. Connect with our expert attorneys and get the support you need for your case. 
          </p>

          <div className={`flex ${isMobile ? 'flex-col items-center justify-center' : 'flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start'} gap-4`}>
            <button 
              className="transition-all duration-300 relative overflow-hidden"
              style={{
                backgroundColor: '#2E5266',
                color: '#f5f6f7',
                border: '2px solid transparent',
                borderRadius: '8px',
                width: '200px',
                height: '70px',
                fontSize: '18px',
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
              onClick={handleGetToDetailPage}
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
