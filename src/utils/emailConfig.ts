// EmailJS configuration - Replace with your actual IDs from emailjs.com
export const EMAILJS_CONFIG = {
  serviceID: 'YOUR_SERVICE_ID_HERE',              // e.g., 'service_abc123' (same for contact and reviews)
  templateID: 'YOUR_TEMPLATE_ID_HERE',            // For contact form, e.g., 'template_def456'
  reviewTemplateID: 'YOUR_REVIEW_TEMPLATE_ID_HERE', // New: For reviews, e.g., 'template_review789' (from Step 10.2)
  userID: 'YOUR_USER_ID_HERE',                    // e.g., 'user_ghi789'
};

// Owner's contact details (for display in forms)
export const OWNER_INFO = {
  name: '[Owner\'s Name]',                        // e.g., 'John Doe'
  email: '[Owner\'s Email]',                      // e.g., 'owner@yommytech.com'
  phone: '[Owner\'s Phone Number]',               // e.g., '+1-123-456-7890'
  address: '[Company Address]',                   // e.g., '123 Main St, City, State 12345'
};