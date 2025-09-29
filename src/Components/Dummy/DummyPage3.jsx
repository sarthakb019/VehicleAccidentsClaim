import { CheckCircle } from "lucide-react"
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

export default function DummyPage3() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Image with overlay */}
          <div className="relative">
            <div 
              className="relative"
              style={getComponentStyle('imageContainer')}
            >
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
                alt="Healthcare professionals team"
                width={600}
                className="w-full h-[400px] object-cover"
                loading="eager"
              />

              {/* Experience badge overlay */}
              <div style={getComponentStyle('experienceBadge')}>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <CheckCircle style={getComponentStyle('icon')} />
                  </div>
                  <div>
                    <h3 
                      className="mb-1"
                      style={getTypographyStyle('badgeTitle')}
                    >
                      25 Years of experience
                    </h3>
                    <p 
                      className="leading-relaxed"
                      style={getTypographyStyle('badgeText')}
                    >
                      We have been serving the community with excellence and compassion for over 25 years
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-6">
            {/* About Us label */}
            <div style={getTypographyStyle('sectionLabel')}>About Us</div>

            {/* Main heading */}
            <h1 
              className="leading-tight text-balance"
              style={{
                ...getTypographyStyle('h1'),
                fontSize: '3rem', // 3xl lg:4xl xl:5xl
              }}
            >
              Trusted Guidance for Motor Vehicle Accident Victims
            </h1>

            {/* Description */}
            <p 
              className="leading-relaxed"
              style={{
                ...getTypographyStyle('body'),
                fontSize: '1rem', // base lg:lg
              }}
            >
              We are committed to helping victims of motor vehicle accidents understand their rights and take the right steps toward fair settlements. Our focus is on providing clear information, reliable connections, and compassionate support so you never feel alone in the process.
            </p>

            {/* Key features list */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle style={getComponentStyle('icon')} />
                <span 
                  className="leading-relaxed"
                  style={{
                    ...getTypographyStyle('body'),
                    fontSize: '1rem',
                  }}
                >
                  Clear and transparent guidance
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <CheckCircle style={getComponentStyle('icon')} />
                <span 
                  className="leading-relaxed"
                  style={{
                    ...getTypographyStyle('body'),
                    fontSize: '1rem',
                  }}
                >
                  Compassionate, client-focused support
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <CheckCircle style={getComponentStyle('icon')} />
                <span 
                  className="leading-relaxed"
                  style={{
                    ...getTypographyStyle('body'),
                    fontSize: '1rem',
                  }}
                >
                  Reliable legal connections tailored to your case
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
