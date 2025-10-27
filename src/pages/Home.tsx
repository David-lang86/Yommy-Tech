import React from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Button 
} from '@mui/material';
import { Link } from 'react-router-dom';  // Fixed: Import for routing in Button
import Slideshow from '../components/Slideshow';  // Your slideshow component

const Home: React.FC = () => (
  <Container maxWidth="lg">
    {/* Welcome Section */}
    <Box sx={{ textAlign: 'center', mt: 4, mb: 4 }}>
      <Typography 
        variant="h2" 
        align="center" 
        gutterBottom 
        sx={{ 
          color: 'primary.main',  // Gray from theme
          fontWeight: 300 
        }}
      >
        Welcome to Yommy-Tech Innovations
      </Typography>
      <Typography 
        variant="body1" 
        align="center" 
        sx={{ 
          fontSize: '1.2rem', 
          color: 'text.secondary',
          maxWidth: 600,
          mx: 'auto'
        }}
      >
        Specializing in high-quality aluminum windows, doors, and related products. 
        We offer professional installation, maintenance, and repair services to meet your needs.
      </Typography>
    </Box>

    {/* Slideshow Section */}
    <Slideshow />
    

    {/* CTA Section */}
    <Box 
      sx={{ 
        textAlign: 'center', 
        mt: 4, 
        p: 4, 
        backgroundColor: 'background.paper',
        borderRadius: 2,
        boxShadow: 1
      }}
    >
      <Typography variant="h5" gutterBottom sx={{ color: 'secondary.main' }}>
        Ready to Get Started?
      </Typography>
      <Typography variant="body2" gutterBottom sx={{ mb: 2 }}>
        Contact us for a free quote on your next project.
      </Typography>
      <Button 
        variant="outlined" 
        component={Link}  // Fixed: Now uses imported Link for routing
        to="/contact" 
        size="large" 
        color="primary"
        sx={{ 
          px: 4, 
          py: 1.5,
          fontSize: '1.1rem'
        }}
      >
        Contact Us Today
      </Button>
    </Box>
  </Container>
);

export default Home;