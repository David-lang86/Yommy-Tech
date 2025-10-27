import React from 'react';
import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const cards = [
    { title: 'Innovation', text: 'We bring fresh ideas to every project we handle.' },
    { title: 'Excellence', text: 'We maintain high standards in all our operations.' },
    { title: 'Integrity', text: 'We do what’s right, always.' },
    { title: 'Customer Focus', text: 'Your satisfaction drives everything we do.' },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: 8,
        px: { xs: 2, sm: 6 },
        background: 'linear-gradient(135deg, #f5f5f5 0%, #fff 100%)',
        minHeight: '100vh',
      }}
    >
      {/* Title */}
      <Typography
        variant="h3"
        align="center"
        sx={{
          mb: 5,
          fontWeight: 'bold',
          color: '#CD7F32',
          textShadow: '0 0 10px rgba(205,127,50,0.4)',
          transition: 'color 0.28s ease, text-shadow 0.28s ease',
          '&:hover': {
            color: '#B87333',
            textShadow: '0 0 20px rgba(205,127,50,0.7)',
          },
        }}
      >
        About Us
      </Typography>

      {/* Intro paragraph */}
      <Typography
        align="center"
        sx={{
          maxWidth: '760px',
          mx: 'auto',
          mb: 6,
          fontSize: '1.05rem',
          color: '#333',
          lineHeight: 1.7,
        }}
      >
        At <strong>Yommy-Tech Innovations</strong>, we are driven by innovation, reliability, and customer satisfaction.
        Our mission is to deliver quality products and services that help our clients grow in a rapidly changing world.
      </Typography>

      {/* Responsive CSS Grid (no MUI Grid component) */}
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          maxWidth: 1100,
          mx: 'auto',
          // responsive columns: 1 on xs, 2 on sm, 4 on md+
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
        }}
      >
        {cards.map((c) => (
          <Card
            key={c.title}
            sx={{
              textAlign: 'center',
              borderRadius: 3,
              background: '#FAFAFA',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
              transition: 'transform 0.28s ease, box-shadow 0.28s ease',
              '&:hover': {
                transform: 'translateY(-6px)',
                boxShadow: '0 10px 22px rgba(205,127,50,0.25)',
                border: '1px solid rgba(205,127,50,0.18)',
              },
              p: 2,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  color: '#CD7F32',
                  mb: 1,
                  fontWeight: 700,
                }}
              >
                {c.title}
              </Typography>
              <Typography sx={{ color: '#555' }}>{c.text}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* CTA */}
      <Box textAlign="center" mt={8}>
        <Button
          component={Link}
          to="/contact"
          variant="contained"
          sx={{
            background: 'linear-gradient(135deg, #CD7F32 0%, #B87333 100%)',
            color: '#fff',
            px: 4,
            py: 1.25,
            borderRadius: 2,
            fontWeight: 700,
            textTransform: 'none',
            boxShadow: '0 6px 18px rgba(205,127,50,0.22)',
            '&:hover': {
              boxShadow: '0 8px 22px rgba(205,127,50,0.30)',
            },
          }}
        >
          Learn More
        </Button>
      </Box>
    </Box>
  );
};

export default About;
