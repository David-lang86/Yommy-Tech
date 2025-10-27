import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Alert, 
  Container 
} from '@mui/material';
import emailjs from 'emailjs-com';
import { EMAILJS_CONFIG, OWNER_INFO } from '../utils/emailConfig';  // Import config

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ 
    name: '', 
    email: '', 
    phone: '', 
    message: '' 
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setErrorMsg('Please fill in all fields.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceID,
        EMAILJS_CONFIG.templateID,
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone: formData.phone,
          message: formData.message,
        },
        EMAILJS_CONFIG.userID
      );
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });  // Reset form
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setErrorMsg('Failed to send message. Please check your connection and try again.');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8, mb: 8 }}>
      <Typography 
        variant="h4" 
        align="center" 
        gutterBottom 
        sx={{ color: 'primary.main', mb: 2 }}
      >
        Get in Touch
      </Typography>
      <Typography 
        variant="h6" 
        align="center" 
        gutterBottom 
        sx={{ color: 'text.secondary', mb: 4 }}
      >
        We'd love to discuss your aluminum window, door, or product needs. 
        Fill out the form below or contact {OWNER_INFO.name} directly.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto' }}>
        {status === 'success' && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Thank you, {formData.name}! Your message has been sent to {OWNER_INFO.name}. 
            We'll get back to you soon.
          </Alert>
        )}
        {status === 'error' && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMsg}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Full Name *"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Email Address *"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Phone Number *"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Message *"
          name="message"
          multiline
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          color="secondary"
          disabled={status === 'sending'}
          sx={{ py: 1.5, fontSize: '1.1rem' }}
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </Button>
      </Box>

      {/* Direct Contact Info */}
      <Box sx={{ mt: 6, textAlign: 'center', p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
          Or Reach Us Directly
        </Typography>
        <Typography variant="body1" gutterBottom>
          {OWNER_INFO.name} | Phone: {OWNER_INFO.phone}
        </Typography>
        <Typography variant="body1" gutterBottom>
          Email: {OWNER_INFO.email}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {OWNER_INFO.address}
        </Typography>
      </Box>
    </Container>
  );
};

export default ContactForm;