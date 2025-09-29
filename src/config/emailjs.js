import emailjs from '@emailjs/browser';

// EmailJS Configuration via env vars
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_5lu7ejq',
  TEMPLATE_ID_HOME1: 'template_1a1600e',
  TEMPLATE_ID_CONTACT: 'template_ui59zfu',
  TEMPLATE_ID_HOME1_CONFIRM: 'template_eiiz6ym',
  TEMPLATE_ID_CONTACT_CONFIRM: 'template_6hzep9v',
  PUBLIC_KEY: 'DyDZ85E9uwzwSyUoD',
};

// Initialize EmailJS
export const initEmailJS = () => {
  if (EMAILJS_CONFIG.PUBLIC_KEY) {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
  } else {
    console.warn('EmailJS PUBLIC_KEY is not set');
  }
};

// Send email for Home1 form (Motor Vehicle Accident)
export const sendHome1Email = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      state: formData.state,
      details: formData.details,
      to_email: 'your-email@example.com', // Replace with your email
      subject: 'New Motor Vehicle Accident Inquiry',
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID_HOME1,
      templateParams
    );

    // Confirmation email to user (if template configured)
    if (EMAILJS_CONFIG.TEMPLATE_ID_HOME1_CONFIRM) {
      const confirmParams = {
        to_email: formData.email,
        to_name: formData.name,
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        state: formData.state,
        details: formData.details,
        subject: 'We received your inquiry',
      };
      try {
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID_HOME1_CONFIRM,
          confirmParams
        );
      } catch (e) {
        console.warn('EmailJS confirmation (Home1) failed:', e);
      }
    }

    return { success: true, response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error };
  }
};

// Send email for Contact Us form
export const sendContactEmail = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      country: formData.country,
      additional_info: formData.additionalInfo,
      to_email: 'your-email@example.com', // Replace with your email
      subject: 'New Contact Form Submission',
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID_CONTACT,
      templateParams
    );

    // Confirmation email to user (if template configured)
    if (EMAILJS_CONFIG.TEMPLATE_ID_CONTACT_CONFIRM) {
      const confirmParams = {
        // Make sure your EmailJS template "To" field is set to {{to_email}}
        to_email: formData.email,
        // Provide alternates in case your template uses different var names
        user_email: formData.email,
        reply_to: formData.email,
        to_name: formData.name,
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        country: formData.country,
        additional_info: formData.additionalInfo,
        subject: 'Thanks for contacting us',
      };
      try {
        const confirmResponse = await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID_CONTACT_CONFIRM,
          confirmParams
        );
        if (!confirmResponse || confirmResponse.status !== 200) {
          console.warn('EmailJS confirmation (Contact) unexpected response:', confirmResponse);
        }
      } catch (e) {
        console.warn('EmailJS confirmation (Contact) failed:', e);
      }
    }

    return { success: true, response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error };
  }
};

// Generic email sending function
export const sendEmail = async (templateId, templateParams) => {
  try {
    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      templateId,
      templateParams
    );

    return { success: true, response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error };
  }
};
