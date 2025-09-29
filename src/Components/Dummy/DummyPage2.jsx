import React from "react";
import { dummyStyles, getTypographyStyle } from './DummyStyles';

const DummyPage2 = () => {
  return (
    <div className="overflow-hidden bg-white flex items-center w-full" style={{ height: '90px' }}>
      <div
        className="flex animate-marquee whitespace-nowrap gap-16 w-max"
      >
        {/* Marquee items, duplicated for seamless loop */}
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marquee')}
        >
          <span 
            className="text-xl"
            style={{ fontWeight: '700' }}
          >
            ⋮
          </span>
          <span>one medical</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marqueeBold')}
        >
          <span>MEDICALPARK</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={{
            ...getTypographyStyle('marquee'),
            fontFamily: 'serif',
          }}
        >
          <span>Dovepress</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marquee')}
        >
          <span className="flex items-center mr-1">
            <span 
              className="inline-block w-5 h-5 rounded-sm mr-1" 
              style={{ backgroundColor: dummyStyles.colors.border.medium }}
            />
            <span 
              className="inline-block w-5 h-5 rounded-sm" 
              style={{ backgroundColor: dummyStyles.colors.border.medium }}
            />
          </span>
          <span style={{ fontWeight: '600' }}>Cleveland Clinic</span>
        </div>
        {/* Duplicate for seamless animation */}
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marquee')}
        >
          <span 
            className="text-xl"
            style={{ fontWeight: '700' }}
          >
            ⋮
          </span>
          <span>one medical</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marqueeBold')}
        >
          <span>MEDICALPARK</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={{
            ...getTypographyStyle('marquee'),
            fontFamily: 'serif',
          }}
        >
          <span>Dovepress</span>
        </div>
        <div 
          className="flex items-center gap-2 mr-8"
          style={getTypographyStyle('marquee')}
        >
          <span className="flex items-center mr-1">
            <span 
              className="inline-block w-5 h-5 rounded-sm mr-1" 
              style={{ backgroundColor: dummyStyles.colors.border.medium }}
            />
            <span 
              className="inline-block w-5 h-5 rounded-sm" 
              style={{ backgroundColor: dummyStyles.colors.border.medium }}
            />
          </span>
          <span style={{ fontWeight: '600' }}>Cleveland Clinic</span>
        </div>
      </div>
    </div>
  );
};

export default DummyPage2;