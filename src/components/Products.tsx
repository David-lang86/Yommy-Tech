import React from 'react';
import { Box, Card, CardContent, CardMedia, Typography, Button } from '@mui/material';
import { Phone } from '@mui/icons-material';

const products = [
  {
    title: 'Aluminium Roofing Sheets',
    description: 'Durable, weather-resistant roofing sheets suitable for all building types.',
    image: 'logo.png',
  },
  {
    title: 'Aluminium Windows',
    description: 'Stylish, lightweight, and corrosion-resistant window frames.',
    image: 'logo.png',
  },
  {
    title: 'Aluminium Doors',
    description: 'Strong and elegant doors perfect for modern buildings.',
    image: 'logo.png',
  },
  {
    title: 'Aluminium Composite Panels',
    description: 'Ideal for cladding, signage, and interior decoration.',
    image: 'logo.png',
  },
  {
    title: 'Aluminium Railings',
    description: 'High-strength, sleek, and easy-to-install railing systems.',
    image: 'logo.png',
  },
  {
    title: 'Aluminium Profiles',
    description: 'Customizable profiles for industrial and architectural applications.',
    image: 'logo.png',
  },
];

const Products: React.FC = () => {
  return (
    <Box
      sx={{
        p: { xs: 2, sm: 4 },
        backgroundColor: '#f8f8f8',
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{
          fontWeight: 'bold',
          color: '#2e2e2e',
          mb: 4,
        }}
      >
        Our Aluminium Products
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 3,
          justifyItems: 'center',
        }}
      >
        {products.map((product) => (
          <Card
            key={product.title}
            sx={{
              width: 320,
              borderRadius: 3,
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 6px 25px rgba(0,0,0,0.2)',
              },
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={product.image}
              alt={product.title}
              sx={{ objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
            />
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                {product.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, color: '#555' }}>
                {product.description}
              </Typography>

              <Button
                variant="contained"
                startIcon={<Phone />}
                href="tel:+2348107471384" // ✅ Replace with your actual number
                sx={{
                  backgroundColor: '#b87333',
                  '&:hover': {
                    backgroundColor: '#d28e57',
                    boxShadow: '0 0 10px #b87333',
                  },
                  textTransform: 'none',
                }}
              >
                Call to Order
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Products;
