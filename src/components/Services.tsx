import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Phone } from 'lucide-react';

const services = [
  {
    title: 'Aluminium Fabrication',
    description: 'Custom fabrication of aluminium doors, windows, and frames to suit all designs.',
  },
  {
    title: 'Installation Services',
    description: 'Professional installation of aluminium fittings for both residential and commercial projects.',
  },
  {
    title: 'Roofing & Cladding',
    description: 'Durable aluminium roofing and wall cladding solutions with long-lasting finishes.',
  },
  {
    title: 'Glass & Aluminium Works',
    description: 'Elegant glass installations combined with aluminium structures for a modern look.',
  },
  {
    title: 'Repairs & Maintenance',
    description: 'We handle repairs and scheduled maintenance to keep your aluminium structures perfect.',
  },
  {
    title: 'Consultation & Design',
    description: 'Get expert advice and design guidance for your next aluminium project.',
  },
];

const Services: React.FC = () => {
  const handleCall = () => {
    window.location.href = 'tel:+2348012345678'; // ✅ Replace with your real business phone number
  };

  return (
    <Box sx={{ p: 4, backgroundColor: '#fdfdfd', minHeight: '100vh' }}>
      <Typography
        variant="h3"
        sx={{
          textAlign: 'center',
          fontWeight: 700,
          color: '#CD7F32',
          mb: 4,
        }}
      >
        Our Services
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
          gap: 3,
        }}
      >
        {services.map((service) => (
          <Card
            key={service.title}
            sx={{
              background: '#fff',
              borderRadius: 3,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              transition: 'transform 0.3s ease',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ color: '#CD7F32', fontWeight: 600, mb: 1 }}>
                {service.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {service.description}
              </Typography>
              <Button
                variant="contained"
                startIcon={<Phone size={18} />}
                onClick={handleCall}
                sx={{
                  backgroundColor: '#CD7F32',
                  '&:hover': { backgroundColor: '#b36b2d' },
                }}
              >
                Call to Book
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Services;
