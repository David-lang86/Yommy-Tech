import React, { useState } from 'react';
import { Box, Typography, Card, CardMedia, Modal, Button } from '@mui/material';
import { Phone } from 'lucide-react';

const images = [
  { src: 'logo.png', title: 'Sliding Windows' },
  { src: 'logo.png', title: 'Glass Doors' },
  { src: 'logo.png', title: 'Roofing Sheets' },
  { src: 'logo.png', title: 'Office Partition' },
  { src: 'logo.png', title: 'Kitchen Frames' },
  { src: 'logo.png', title: 'Balcony Railings' },
];

const Gallery: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const handleOpen = (src: string) => {
    setSelectedImg(src);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleCall = () => {
    window.location.href = 'tel:+2348012345678'; // ✅ Replace with your business number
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
        Our Gallery
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
          gap: 3,
        }}
      >
        {images.map((img) => (
          <Card
            key={img.src}
            sx={{
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
              borderRadius: 3,
              transition: 'transform 0.3s ease',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardMedia
              component="img"
              image={img.src}
              alt={img.title}
              sx={{
                height: 220,
                objectFit: 'cover',
                cursor: 'pointer',
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
              }}
              onClick={() => handleOpen(img.src)}
            />
            <Typography
              variant="subtitle1"
              sx={{
                p: 2,
                fontWeight: 600,
                color: '#333',
                textAlign: 'center',
              }}
            >
              {img.title}
            </Typography>

            <Button
              fullWidth
              variant="contained"
              startIcon={<Phone size={18} />}
              onClick={handleCall}
              sx={{
                backgroundColor: '#CD7F32',
                borderBottomLeftRadius: 12,
                borderBottomRightRadius: 12,
                '&:hover': { backgroundColor: '#b36b2d' },
              }}
            >
              Call to Order
            </Button>
          </Card>
        ))}
      </Box>

      {/* ✅ Modal for image preview */}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            maxWidth: '90%',
            maxHeight: '80%',
            outline: 'none',
          }}
        >
          {selectedImg && (
            <img
              src={selectedImg}
              alt="Preview"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                borderRadius: '12px',
                boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
              }}
            />
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default Gallery;
