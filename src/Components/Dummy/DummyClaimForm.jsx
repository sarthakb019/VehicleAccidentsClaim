import React, { useState } from 'react';
import Button from '@mui/material/Button';
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

const DummyClaimForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    state: '',
    exposureType: '',
    exposureLocation: '',
    dateOfBirth: '',
    diagnosis: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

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
            style={getTypographyStyle('sectionLabel')}
          >
            Legal Consultation
          </div>
          <h1 
            className="mb-6 leading-tight"
            style={{
              ...getTypographyStyle('h1'),
              fontSize: '2.5rem',
            }}
          >
            File Your <span style={{ color: dummyStyles.colors.primary }}>Claim</span>
            <br />
            Get the Compensation You Deserve
          </h1>
          <p 
            className="max-w-2xl mx-auto leading-relaxed"
            style={getTypographyStyle('body')}
          >
            Our experienced legal team is here to help you navigate the claims process and fight for your rights.
            Fill out the form below to get started with your free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Information Panel - Takes 1 column (Left Side) */}
          <div className="lg:col-span-1 space-y-6">
            {/* Why Choose Us Card */}
            <div 
              className="p-6"
              style={getComponentStyle('ctaCard')}
            >
              <h3 
                className="mb-4"
                style={getTypographyStyle('h3')}
              >
                Why Choose Our Firm?
              </h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <div 
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: dummyStyles.colors.primaryLight }}
                  />
                  <p 
                    style={{
                      ...getTypographyStyle('bodySmall'),
                      color: dummyStyles.colors.primaryLight,
                    }}
                  >
                    Over 25 years of experience in asbestos litigation
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div 
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: dummyStyles.colors.primaryLight }}
                  />
                  <p 
                    style={{
                      ...getTypographyStyle('bodySmall'),
                      color: dummyStyles.colors.primaryLight,
                    }}
                  >
                    Billions recovered for our clients
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div 
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: dummyStyles.colors.primaryLight }}
                  />
                  <p 
                    style={{
                      ...getTypographyStyle('bodySmall'),
                      color: dummyStyles.colors.primaryLight,
                    }}
                  >
                    No fees unless we win your case
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div 
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: dummyStyles.colors.primaryLight }}
                  />
                  <p 
                    style={{
                      ...getTypographyStyle('bodySmall'),
                      color: dummyStyles.colors.primaryLight,
                    }}
                  >
                    Free consultation and case evaluation
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information Card */}
            <div 
              className="p-6"
              style={getComponentStyle('card')}
            >
              <h3 
                className="mb-4"
                style={{
                  ...getTypographyStyle('h3'),
                  color: dummyStyles.colors.text.primary,
                }}
              >
                Need Immediate Help?
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: dummyStyles.colors.primary }}
                  >
                    <span style={{ color: '#ffffff', fontSize: '0.75rem' }}>📞</span>
                  </div>
                  <div>
                    <p style={getTypographyStyle('bodySmall')}>Call Us Now</p>
                    <p 
                      style={{
                        ...getTypographyStyle('serviceTitle'),
                        color: dummyStyles.colors.primary,
                      }}
                    >
                      1-800-LAW-HELP
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: dummyStyles.colors.primary }}
                  >
                    <span style={{ color: '#ffffff', fontSize: '0.75rem' }}>✉️</span>
                  </div>
                  <div>
                    <p style={getTypographyStyle('bodySmall')}>Email Us</p>
                    <p 
                      style={{
                        ...getTypographyStyle('serviceTitle'),
                        color: dummyStyles.colors.primary,
                      }}
                    >
                      help@lawfirm.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Confidentiality Notice */}
            <div 
              className="p-4 border-l-4"
              style={{
                backgroundColor: dummyStyles.colors.backgroundSecondary,
                borderLeftColor: dummyStyles.colors.primary,
              }}
            >
              <p 
                style={{
                  ...getTypographyStyle('bodySmall'),
                  fontStyle: 'italic',
                }}
              >
                <strong>Confidentiality Notice:</strong> All information submitted is protected by attorney-client privilege and will be kept strictly confidential.
              </p>
            </div>
          </div>

          {/* Form Section - Takes 2 columns (Right Side) */}
          <div className="lg:col-span-2">
            <div 
              className="p-8"
              style={getComponentStyle('card')}
            >
              <h2 
                className="mb-6"
                style={getTypographyStyle('h2')}
              >
                Claim Information Form
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                        focusRingColor: dummyStyles.colors.primary,
                      }}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Location and Exposure Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      State *
                    </label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    >
                      <option value="">Select your state</option>
                      <option value="AL">Alabama</option>
                      <option value="CA">California</option>
                      <option value="FL">Florida</option>
                      <option value="NY">New York</option>
                      <option value="TX">Texas</option>
                      {/* Add more states as needed */}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    />
                  </div>
                </div>

                {/* Exposure Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Type of Exposure *
                    </label>
                    <select
                      name="exposureType"
                      value={formData.exposureType}
                      onChange={handleInputChange}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                      required
                    >
                      <option value="">Select exposure type</option>
                      <option value="occupational">Occupational</option>
                      <option value="environmental">Environmental</option>
                      <option value="secondary">Secondary</option>
                      <option value="product">Product Related</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label 
                      className="block"
                      style={getTypographyStyle('bodySmall')}
                    >
                      Location of Exposure
                    </label>
                    <input
                      type="text"
                      name="exposureLocation"
                      value={formData.exposureLocation}
                      onChange={handleInputChange}
                      placeholder="e.g., Workplace, Home, etc."
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                      style={{
                        borderColor: dummyStyles.colors.border.light,
                      }}
                    />
                  </div>
                </div>

                {/* Diagnosis Information */}
                <div className="space-y-2">
                  <label 
                    className="block"
                    style={getTypographyStyle('bodySmall')}
                  >
                    Diagnosis/Condition
                  </label>
                  <input
                    type="text"
                    name="diagnosis"
                    value={formData.diagnosis}
                    onChange={handleInputChange}
                    placeholder="e.g., Mesothelioma, Lung Cancer, Asbestosis"
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2"
                    style={{
                      borderColor: dummyStyles.colors.border.light,
                    }}
                  />
                </div>

                {/* Additional Information */}
                <div className="space-y-2">
                  <label 
                    className="block"
                    style={getTypographyStyle('bodySmall')}
                  >
                    Additional Information
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Please provide any additional details about your case..."
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 resize-vertical"
                    style={{
                      borderColor: dummyStyles.colors.border.light,
                    }}
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="contained"
                    style={{
                      ...getComponentStyle('button'),
                      backgroundColor: '#ffffff',
                      color: dummyStyles.colors.primary,
                      border: `2px solid ${dummyStyles.colors.primary}`,
                      borderRadius: '12px',
                      padding: '16px 32px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      textTransform: 'none',
                      width: '100%',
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
                    Submit Claim Form
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DummyClaimForm;
