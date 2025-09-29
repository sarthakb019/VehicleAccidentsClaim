// Centralized styling configuration for Dummy components
export const dummyStyles = {
  // Typography
  typography: {
    // Headers
    h1: {
      fontSize: '2.5rem', // 4xl
      fontWeight: '700', // bold
      lineHeight: '1.2',
      color: '#111827', // gray-900
    },
    h2: {
      fontSize: '2rem', // 3xl
      fontWeight: '600', // semibold
      lineHeight: '1.3',
      color: '#111827', // gray-900
    },
    h3: {
      fontSize: '1.25rem', // xl
      fontWeight: '600', // semibold
      lineHeight: '1.4',
      color: '#ffffff', // white for cards
    },
    // Body text
    body: {
      fontSize: '1.125rem', // lg
      fontWeight: '400', // normal
      lineHeight: '1.75',
      color: '#4b5563', // gray-600
    },
    bodySmall: {
      fontSize: '0.875rem', // sm
      fontWeight: '400', // normal
      lineHeight: '1.6',
      color: '#6b7280', // gray-500
    },
    // Brand/Logo text
    brand: {
      fontSize: '0.875rem', // sm
      fontWeight: '500', // medium
      color: '#0d9488', // teal-600
    },
    // Marquee text
    marquee: {
      fontSize: '1.125rem', // lg
      fontWeight: '400', // normal
      color: '#374151', // gray-700
    },
    marqueeBold: {
      fontSize: '1.125rem', // lg
      fontWeight: '600', // semibold
      color: '#374151', // gray-700
    },
    // Button text
    button: {
      fontSize: '0.95rem',
      fontWeight: '700', // bold
      color: '#ffffff',
    },
    // Statistics/Numbers
    statNumber: {
      fontSize: '2.5rem', // 3xl lg:4xl
      fontWeight: '700', // bold
      color: '#0d9488', // teal-600
      lineHeight: '1.1',
    },
    statLabel: {
      fontSize: '0.875rem', // sm
      fontWeight: '400', // normal
      color: '#6b7280', // gray-500
    },
    // Section labels/badges
    sectionLabel: {
      fontSize: '0.875rem', // sm
      fontWeight: '500', // medium
      color: '#0d9488', // teal-600
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
    // Service titles
    serviceTitle: {
      fontSize: '1.25rem', // xl
      fontWeight: '600', // semibold
      color: '#111827', // gray-900
      lineHeight: '1.4',
    },
    // Experience badge
    badgeTitle: {
      fontSize: '0.875rem', // sm
      fontWeight: '600', // semibold
      color: '#111827', // gray-900
      lineHeight: '1.3',
    },
    badgeText: {
      fontSize: '0.75rem', // xs
      fontWeight: '400', // normal
      color: '#6b7280', // gray-500
      lineHeight: '1.5',
    },
    // Doctor card styles
    doctorName: {
      fontSize: '0.875rem', // sm
      fontWeight: '600', // semibold
      color: '#111827', // gray-900
      lineHeight: '1.4',
    },
    doctorSpecialty: {
      fontSize: '0.75rem', // xs
      fontWeight: '400', // normal
      color: '#6b7280', // gray-500
    },
    serviceType: {
      fontSize: '0.75rem', // xs
      fontWeight: '500', // medium
      color: '#0d9488', // teal-600
    },
    // Popular badge
    popularBadge: {
      fontSize: '0.75rem', // xs
      fontWeight: '500', // medium
      color: '#0f766e', // teal-700
    },
    // Feature list text
    featureText: {
      fontSize: '1rem', // base
      fontWeight: '500', // medium
      color: '#374151', // gray-700
    },
    // Link/button text
    linkText: {
      fontSize: '0.875rem', // sm
      fontWeight: '500', // medium
      color: '#6b7280', // gray-500
    },
    // Support badge text
    supportTitle: {
      fontSize: '0.875rem', // sm
      fontWeight: '600', // semibold
      color: '#111827', // gray-900
    },
    supportText: {
      fontSize: '0.75rem', // xs
      fontWeight: '400', // normal
      color: '#6b7280', // gray-500
    },
    // Testimonial styles
    testimonialName: {
      fontSize: '1.125rem', // lg
      fontWeight: '600', // semibold
      color: '#111827', // gray-900
    },
    testimonialRole: {
      fontSize: '0.875rem', // sm
      fontWeight: '400', // normal
      color: '#6b7280', // gray-500
    },
    testimonialDate: {
      fontSize: '0.875rem', // sm
      fontWeight: '400', // normal
      color: '#9ca3af', // gray-400
    },
    testimonialRating: {
      fontSize: '0.875rem', // sm
      fontWeight: '500', // medium
      color: '#111827', // gray-900
    },
    testimonialText: {
      fontSize: '1rem', // base
      fontWeight: '400', // normal
      color: '#374151', // gray-700
      lineHeight: '1.75',
    },
    // Testimonial badge
    testimonialBadge: {
      fontSize: '0.875rem', // sm
      fontWeight: '500', // medium
      color: '#0f766e', // teal-700
    }
  },

  // Colors
  colors: {
    primary: '#0d9488', // teal-600
    primaryLight: '#5eead4', // teal-300
    secondary: '#1976d2', // blue-600
    background: '#ffffff',
    backgroundSecondary: '#f9fafb', // gray-50
    text: {
      primary: '#111827', // gray-900
      secondary: '#4b5563', // gray-600
      tertiary: '#6b7280', // gray-500
      white: '#ffffff',
      brand: '#0d9488', // teal-600
    },
    border: {
      light: '#e5e7eb', // gray-200
      medium: '#d1d5db', // gray-300
      dark: '#0f766e', // teal-700
    }
  },

  // Spacing
  spacing: {
    xs: '0.25rem', // 1
    sm: '0.5rem', // 2
    md: '1rem', // 4
    lg: '1.5rem', // 6
    xl: '2rem', // 8
    xxl: '3rem', // 12
  },

  // Component-specific styles
  components: {
    container: {
      maxWidth: '72rem', // 6xl
      margin: '0 auto',
      padding: '0 1rem',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem', // lg
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb', // gray-200
      overflow: 'hidden',
    },
    ctaCard: {
      backgroundColor: '#0d9488', // teal-600
      border: '1px solid #0f766e', // teal-700
      borderRadius: '0.5rem', // lg
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      backgroundColor: '#1976d2',
      color: '#ffffff',
      fontWeight: '700',
      fontSize: '0.95rem',
      borderRadius: '1.5rem',
      boxShadow: '0 4px 16px rgba(25, 118, 210, 0.2)',
      padding: '0.4rem 1.2rem',
      marginTop: '1rem',
      width: 'auto',
      minWidth: '120px',
      border: 'none',
      cursor: 'pointer',
    },
    grid: {
      display: 'grid',
      gap: '1rem',
    },
    // Experience badge overlay
    experienceBadge: {
      position: 'absolute',
      bottom: '1.5rem',
      left: '1.5rem',
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem',
      padding: '1rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      maxWidth: '18rem',
    },
    // Statistics card
    statsCard: {
      backgroundColor: '#ffffff',
      borderRadius: '0.75rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #f3f4f6',
      padding: '1.5rem',
      marginTop: '2rem',
    },
    // Service card
    serviceCard: {
      backgroundColor: '#ffffff',
      borderRadius: '1rem',
      padding: '2rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      transition: 'box-shadow 0.3s ease',
      cursor: 'default',
    },
    serviceCardHover: {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    // Image container
    imageContainer: {
      position: 'relative',
      borderRadius: '1rem',
      overflow: 'hidden',
    },
    // Icon styles
    icon: {
      width: '2rem',
      height: '2rem',
      color: '#0d9488', // teal-600
    },
    // Doctor card
    doctorCard: {
      backgroundColor: '#ffffff',
      border: 'none',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'box-shadow 0.2s ease',
    },
    doctorCardHover: {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    // Popular badge
    popularBadge: {
      position: 'absolute',
      top: '1rem',
      left: '1rem',
      zIndex: 10,
      backgroundColor: '#ccfbf1', // teal-100
      color: '#0f766e', // teal-700
      fontSize: '0.75rem',
      fontWeight: '500',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
    },
    // Doctor image container
    doctorImageContainer: {
      aspectRatio: '1',
      backgroundColor: '#f3f4f6', // gray-100
      position: 'relative',
      overflow: 'hidden',
    },
    // Doctor card content
    doctorCardContent: {
      padding: '1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
    },
    // Doctor appointment button
    doctorButton: {
      backgroundColor: '#14b8a6', // teal-500
      borderRadius: '8px',
      textTransform: 'none',
      fontWeight: '500',
      width: '100%',
    },
    // Feature check icon
    featureCheck: {
      width: '1.5rem',
      height: '1.5rem',
      backgroundColor: '#0d9488', // teal-600
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    // Feature item
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
    },
    // Quality page button
    qualityButton: {
      backgroundColor: '#0d9488', // teal
      borderRadius: '9999px',
      padding: '0.375rem 1rem',
      fontWeight: '500',
      '&:hover': {
        backgroundColor: '#006d5b',
      },
    },
    // Support badge (DummyPage6)
    supportBadge: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      zIndex: 10,
      backgroundColor: '#ffffff',
      borderRadius: '0.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      padding: '1rem',
      maxWidth: '200px',
    },
    // Main image container (DummyPage6)
    mainImageContainer: {
      position: 'relative',
      borderRadius: '1rem',
      overflow: 'hidden',
      backgroundColor: '#f3f4f6', // gray-100
    },
    // Testimonial badge
    testimonialBadgeContainer: {
      display: 'inline-block',
      backgroundColor: '#ccfbf1', // teal-100
      color: '#0f766e', // teal-700
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '500',
      marginBottom: '1rem',
    },
    // Testimonial card
    testimonialCard: {
      padding: '1.5rem',
      backgroundColor: '#ffffff',
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      marginBottom: '1rem',
      transition: 'box-shadow 0.3s ease',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    },
    testimonialCardHover: {
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    },
    // Avatar styles
    testimonialAvatar: {
      width: '48px',
      height: '48px',
    },
    // See all button
    seeAllButton: {
      color: '#6b7280', // gray-600
      borderColor: '#d1d5db', // gray-300
      backgroundColor: 'transparent',
      '&:hover': {
        backgroundColor: '#f3f4f6', // gray-100
      },
    },
    // Star icon
    starIcon: {
      color: '#FFD700',
      width: '16px',
      height: '16px',
    },
    // Testimonial header layout
    testimonialHeader: {
      display: 'flex',
      alignItems: 'start',
      gap: '1rem',
      marginBottom: '1rem',
    },
    // Testimonial user info
    testimonialUserInfo: {
      flex: 1,
    },
    // Rating container
    ratingContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: '#9ca3af', // gray-400
    },
    // Rating display
    ratingDisplay: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
    }
  },

  // Layout
  layout: {
    minHeight: '100vh',
    gridCols: {
      '1': 'grid-cols-1',
      '2': 'grid-cols-2',
      '5': 'grid-cols-1 lg:grid-cols-5',
    }
  },

  // Responsive breakpoints (for reference)
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  }
};

// Utility functions for applying styles
export const getTypographyStyle = (variant) => {
  return dummyStyles.typography[variant] || dummyStyles.typography.body;
};

export const getColorStyle = (colorPath) => {
  const paths = colorPath.split('.');
  let color = dummyStyles.colors;
  for (const path of paths) {
    color = color[path];
  }
  return color;
};

export const getComponentStyle = (component) => {
  return dummyStyles.components[component] || {};
};