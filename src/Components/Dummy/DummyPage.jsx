import Button from '@mui/material/Button';
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

export default function DummyPage() {
  return (
    <div className="min-h-screen bg-white py-8 px-4 relative">
      <div className="absolute inset-0 bg-gray-50/30">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div 
            className="mb-4"
            style={getTypographyStyle('brand')}
          >
            Motor Vehicle Accident Website
          </div>
          <h1 
            className="mb-6 leading-tight"
            style={{
              ...getTypographyStyle('h1'),
              fontSize: '2.5rem',
            }}
          >
            Helping Victims Recover from <span style={{ color: dummyStyles.colors.primary }}>Motor Vehicle</span>
            <br />
            Accidents
          </h1>
          <p 
            className="max-w-2xl mx-auto leading-relaxed"
            style={getTypographyStyle('body')}
          >
            Get trusted legal guidance to secure the settlement you deserve. Connect with our dedicated motor vehicle accident experts today for a no-cost case review.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          {/* Image Grid - Takes 4 columns on large screens */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {/* Doctor consultation image (repeated for all slots) */}
            {[1,2,3,4].map((i) => (
              <div 
                key={i} 
                className="overflow-hidden"
                style={getComponentStyle('card')}
              >
                <img
                  src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=400&q=80"
                  alt="Doctor consultation"
                  className="w-full h-48 object-cover"
                />
              </div>
            ))}
          </div>

          {/* Call to Action Card - Takes 1 column on large screens */}
          <div className="lg:col-span-1">
            <div 
              className="h-[calc(24rem+1rem)]"
              style={getComponentStyle('ctaCard')}
            >
              <div className="mb-6">
                <h3 
                  className="mb-4"
                  style={getTypographyStyle('h3')}
                >
                  Find more services.
                </h3>
                <p 
                  className="mb-6 leading-relaxed"
                  style={{
                    ...getTypographyStyle('bodySmall'),
                    color: dummyStyles.colors.primaryLight,
                  }}
                >
                  One Stop Shop for All Medical Needs for Complete Recovery
                </p>
              </div>
              <Button
                variant="contained"
                style={{
                  ...getComponentStyle('button'),
                  backgroundColor: '#ffffff',
                  color: dummyStyles.colors.primary,
                  border: `2px solid ${dummyStyles.colors.primary}`,
                  borderRadius: '12px',
                  padding: '12px 24px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  textTransform: 'none',
                  boxShadow: '0 4px 12px rgba(13, 148, 136, 0.2)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: dummyStyles.colors.primary,
                    color: '#ffffff',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 20px rgba(13, 148, 136, 0.3)',
                  }
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = dummyStyles.colors.primary;
                  e.target.style.color = '#ffffff';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(13, 148, 136, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#ffffff';
                  e.target.style.color = dummyStyles.colors.primary;
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 12px rgba(13, 148, 136, 0.2)';
                }}
              >
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
