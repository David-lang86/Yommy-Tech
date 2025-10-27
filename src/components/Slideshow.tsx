import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { 
  Box, 
  Typography, 
  Button 
} from '@mui/material';
import { Link } from 'react-router-dom';

// Slides data (3 images as per specs)
const slides = [
  { 
    image: 'logo.png', 
    title: 'Premium Aluminum Windows', 
    desc: 'Durable, energy-efficient windows designed for modern homes.' 
  },
  { 
    image: 'logo.png', 
    title: 'Stylish Aluminum Doors', 
    desc: 'Custom doors with sleek designs and superior security.' 
  },
  { 
    image: 'logo.png', 
    title: 'Other Aluminum Products', 
    desc: 'Explore our full range of aluminum solutions for your projects.' 
  },
];

const Slideshow: React.FC = () => {
  // Slick slider settings (responsive, auto-play)
  const settings = {
    dots: true,          // Show dots below
    infinite: true,      // Loop forever
    speed: 500,          // Transition speed
    slidesToShow: 1,     // One slide at a time
    slidesToScroll: 1,   // Scroll one at a time
    autoplay: true,      // Auto-advance
    autoplaySpeed: 3000, // 3 seconds per slide
    arrows: true,        // Show next/prev arrows
    responsive: [        // Mobile-friendly
      {
        breakpoint: 768, // Tablets and below
        settings: { arrows: false } // Hide arrows on small screens
      }
    ]
  };

  return (
    <Box sx={{ mt: 4, mb: 4 }}>  {/* Margin for spacing */}
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <Box key={index} sx={{ position: 'relative', height: 400 }}>
            <img 
              src={slide.image} 
              alt={slide.title} 
              style={{ 
                width: '100%', 
                height: 400, 
                objectFit: 'cover'  // Crop to fit without distortion
              }} 
            />
            {/* Overlay text and button */}
            <Box 
              sx={{ 
                position: 'absolute', 
                bottom: 20, 
                left: 20, 
                right: 20, 
                backgroundColor: 'rgba(0,0,0,0.6)',  // Semi-transparent black
                color: 'white', 
                p: 3, 
                borderRadius: 2 
              }}
            >
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                {slide.title}
              </Typography>
              <Typography variant="body1" gutterBottom sx={{ mb: 2 }}>
                {slide.desc}
              </Typography>
              <Button 
                variant="contained" 
                component={Link} 
                to="/products" 
                color="secondary"  // Blue from theme
                size="large"
              >
                Learn More
              </Button>
            </Box>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default Slideshow;