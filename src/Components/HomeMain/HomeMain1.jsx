import Img1 from "../../../src/MVA1.png";
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function HomeMain1() {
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

  const handleAboutUs = () => {
    navigate('/about');
  };

  const handleGetLegalHelp = () => {
    navigate('/contact');
  };

  const renderPrimaryButtons = () => (
    <div className={`flex ${isMobile ? 'flex-col items-center w-full' : 'flex-col sm:flex-row'} gap-4`}>
      <button
        onClick={handleAboutUs}
        className="transition-all duration-300 relative overflow-hidden"
        style={{
          backgroundColor: '#f5f6f7',
          color: '#2E5266',
          fontFamily: '"Inter", sans-serif',
          fontSize: isMobile ? '16px' : '18px',
          fontWeight: 700,
          border: '2px solid #2E5266',
          borderRadius: '8px',
          width: isMobile ? '80%' : '200px',
          height: isMobile ? '60px' : '70px'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#2E5266';
          e.target.style.color = '#FFEB1B';
          e.target.style.borderColor = '#FFEB1B';
          e.target.style.boxShadow = '0 0 20px rgba(235,255,2,0.5)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#f5f6f7';
          e.target.style.color = '#2E5266';
          e.target.style.borderColor = '#2E5266';
          e.target.style.boxShadow = 'none';
        }}
      >
        About us
      </button>
      <button
        onClick={handleGetLegalHelp}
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
      >
        Get Legal Help
      </button>
    </div>
  );

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-6 md:py-12'}`} style={{ backgroundColor: '#f5f6f7' }}>
    {/* // <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} */}
      {/* style={{ backgroundColor: '#f5f6f7', height: isMobile ? '100vh' : '80vh' }}> */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Left Content Section */}
        <div className="space-y-8">
          <div className="space-y-2">
            <div style={{ marginTop: isMobile ? '4px' : '6px' }} className="relative">
              <h2
                className="leading-tight"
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
                <span
                  style={{
                    display: 'block',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '14px' : '25px',
                    fontWeight: 600,
                    lineHeight: isMobile ? '18px' : '35px',
                    color: '#2E5266',
                    marginBottom: isMobile ? '0px' : '2px'
                  }}
                >
                  Helping Victims Of 
                </span>
                Motor Vehicle

                <br />
                <span style={{ marginBottom: '16px', display: 'inline-block' }}>Accidents</span>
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
            Get the legal support you need to secure the settlement you deserve. Connect with our expert attorneys for a free case review today.
          </p>

          {!isMobile && renderPrimaryButtons()}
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
          {isMobile && (
            <div className="mt-6">
              {renderPrimaryButtons()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
