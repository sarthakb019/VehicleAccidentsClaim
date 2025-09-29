import { Check } from "lucide-react"
import Button from '@mui/material/Button'
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

export default function DummyPage6() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            {/* Section Badge */}
            <div className="inline-block">
              <span style={getTypographyStyle('sectionLabel')}>Claim Process</span>
            </div>

            {/* Main Heading */}
            <h1 
              className="leading-tight"
              style={{
                ...getTypographyStyle('h1'),
                fontSize: '2.5rem', // 4xl lg:5xl
              }}
            >
              A Clear Path to Your Claim
            </h1>

            {/* Description */}
            <p 
              className="leading-relaxed"
              style={getTypographyStyle('body')}
            >
              We make the legal process simple and transparent, so you always know what to expect after an accident.
            </p>

            {/* Step List */}
            <div className="space-y-4">
              <div style={getComponentStyle('featureItem')}>
                <div style={getComponentStyle('featureCheck')}>
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <div>
                  <span style={{...getTypographyStyle('featureText'), fontWeight: 'bold'}}>Step 1: Free Claim Review</span>
                  <p style={{...getTypographyStyle('body'), fontSize: '0.9rem', marginTop: '4px'}}>Understand your rights and options quickly.</p>
                </div>
              </div>

              <div style={getComponentStyle('featureItem')}>
                <div style={getComponentStyle('featureCheck')}>
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <div>
                  <span style={{...getTypographyStyle('featureText'), fontWeight: 'bold'}}>Step 2: Case Preparation</span>
                  <p style={{...getTypographyStyle('body'), fontSize: '0.9rem', marginTop: '4px'}}>We gather documents, evidence, and reports for a strong claim.</p>
                </div>
              </div>

              <div style={getComponentStyle('featureItem')}>
                <div style={getComponentStyle('featureCheck')}>
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <div>
                  <span style={{...getTypographyStyle('featureText'), fontWeight: 'bold'}}>Step 3: Negotiation & Settlement</span>
                  <p style={{...getTypographyStyle('body'), fontSize: '0.9rem', marginTop: '4px'}}>Skilled support in dealing with insurance companies.</p>
                </div>
              </div>

              <div style={getComponentStyle('featureItem')}>
                <div style={getComponentStyle('featureCheck')}>
                  <span className="text-white font-bold text-sm">4</span>
                </div>
                <div>
                  <span style={{...getTypographyStyle('featureText'), fontWeight: 'bold'}}>Step 4: Legal Action if Needed</span>
                  <p style={{...getTypographyStyle('body'), fontSize: '0.9rem', marginTop: '4px'}}>Pursue justice confidently with experienced attorneys.</p>
                </div>
              </div>
            </div>

            {/* Get Started Button */}
            <div className="pt-4">
              <Button 
                variant="contained" 
                color="primary" 
                style={getComponentStyle('qualityButton')}
              >
                Start Your Claim
              </Button>
            </div>
          </div>

          {/* Right Content - Image Section */}
          <div className="relative">
            {/* 24/7 Support Badge */}
            <div style={getComponentStyle('supportBadge')}>
              <div className="flex items-start gap-3">
                <div style={getComponentStyle('featureCheck')}>
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 style={getTypographyStyle('supportTitle')}>24/7 Legal Support</h3>
                  <p 
                    className="mt-1"
                    style={getTypographyStyle('supportText')}
                  >
                    We are available when you need us most
                  </p>
                </div>
              </div>
            </div>

            {/* Main Image */}
            <div style={getComponentStyle('mainImageContainer')}>
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6EPbzAtruw86GTSgaXvGhjQEK8BQY6.png"
                alt="Legal professionals - attorneys and staff reviewing case documents and preparing claims"
                className="w-full h-96 object-cover" // Increased height
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
