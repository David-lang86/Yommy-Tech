import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
} from '@mui/material';

const Testimonials: React.FC = () => {
  const reviews = useSelector((state: RootState) => state.reviews.approved);

  return (
    <Box sx={{ p: 4, backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          fontWeight: 'bold',
          color: '#CD7F32',
          textAlign: 'center',
        }}
      >
        What Our Customers Say
      </Typography>

      {(!reviews || reviews.length === 0) ? (
        <Typography textAlign="center" color="text.secondary">
          No testimonials yet. Check back soon!
        </Typography>
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 3,
          }}
        >
          {reviews.map((review) => (
            <Card
              key={review.id}
              sx={{
                width: { xs: '100%', sm: '45%', md: '30%' },
                backgroundColor: '#fff',
                borderRadius: 3,
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-6px)' },
                p: 2,
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    src={review.photo}
                    sx={{
                      bgcolor: '#CD7F32',
                      mr: 2,
                      width: 56,
                      height: 56,
                      fontSize: 20,
                    }}
                  >
                    {!review.photo && review.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{review.name}</Typography>
                    <Rating
                      value={review.rating || 0}
                      precision={0.5}
                      readOnly
                      size="small"
                    />
                  </Box>
                </Box>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontStyle: 'italic' }}
                >
                  “{review.message}”
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Testimonials;
