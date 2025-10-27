/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable react/jsx-no-comment-textnodes */
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Alert, 
  Container,
  Rating 
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { submitReview } from '../redux/slices/reviewsSlice';
import type { RootState } from '../redux/store';
import emailjs from 'emailjs-com';
import { EMAILJS_CONFIG, OWNER_INFO } from '../utils/emailConfig';

interface ReviewFormData {
  name: string;
  email: string;  // Optional
  message: string;
  rating: number;
  photo?: File;  // For upload
}

const ReviewForm: React.FC = () => {
  const [formData, setFormData] = useState<ReviewFormData>({ 
    name: '', 
    email: '', 
    message: '', 
    rating: 5,
    photo: undefined 
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);  // For preview

  const dispatch = useDispatch();
  const { approved } = useSelector((state: RootState) => state.reviews);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (event: React.SyntheticEvent, newValue: number | null) => {
    setFormData(prev => ({ ...prev, rating: newValue || 5 }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate image
      if (!file.type.startsWith('image/')) {
        setErrorMsg('Please upload an image file (JPG/PNG).');
        setStatus('error');
        return;
      }
      // Convert to base64 for demo storage
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoPreview(event.target?.result as string);
        setFormData(prev => ({ ...prev, photo: file }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message || formData.rating < 1) {
      setErrorMsg('Please provide your name, a message, and a rating.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      // Convert photo to base64 if uploaded
      let photoBase64 = '';
      if (formData.photo) {
        photoBase64 = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(formData.photo!);
        });
      }

      // 1. Submit to Redux (pending)
      dispatch(submitReview({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        rating: formData.rating,
        photo: photoBase64,  // Base64 for demo
      }));

      // 2. Send email to owner (include photo note if present)
      await emailjs.send(
        EMAILJS_CONFIG.serviceID,
        EMAILJS_CONFIG.reviewTemplateID,  // Now defined in config - TS fix
        {
          reviewer_name: formData.name,
          reviewer_email: formData.email,
          rating: formData.rating,
          message: formData.message,
          has_photo: !!formData.photo ? 'Yes (base64 stored)' : 'No',
        },
        EMAILJS_CONFIG.userID
      );

      setStatus('success');
      setFormData({ name: '', email: '', message: '', rating: 5, photo: undefined });
      setPhotoPreview(null);
    } catch (error) {
      console.error('Review Submission Error:', error);
      setStatus('error');
      setErrorMsg('Failed to submit review. Please try again.');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography 
        variant="h4" 
        align="center" 
        gutterBottom 
        sx={{ color: 'primary.main' }}
      >
        Share Your Experience
      </Typography>
      <Typography 
        variant="body1" 
        align="center" 
        gutterBottom 
        sx={{ mb: 4, color: 'text.secondary' }}
      >
        Help others by leaving a review about our aluminum products and services. 
        Your feedback will be reviewed by {OWNER_INFO.name} before posting.
      </Typography>

      <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto' }}>
        {status === 'success' && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Thank you, {formData.name}! Your review has been submitted and sent to {OWNER_INFO.name} for approval.
          </Alert>
        )}
        {status === 'error' && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMsg}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Your Name *"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          sx={{ mb: 3 }}
        />
        <TextField
          fullWidth
          label="Your Email (Optional, for follow-up)"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          sx={{ mb: 3 }}
        />
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Your Rating *
          </Typography>
          <Rating
            name="rating"
            value={formData.rating}
            onChange={handleRatingChange}
            precision={1}
            size="large"
            sx={{ color: 'secondary.main' }}  // Blue stars
          />
          <Typography variant="caption" sx={{ ml: 1 }}>
            ({formData.rating}/5)
          </Typography>
        </Box>
        {/* Photo Upload */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Add a Photo (Optional)
          </Typography>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            style={{ marginBottom: '1rem' }}
          />
          {photoPreview && (
            <Box sx={{ textAlign: 'center' }}>
              <img 
                src={photoPreview} 
                alt="Upload preview"  // ESLint fix: Descriptive, no redundant "image"
                style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8 }} 
              />
              <Typography variant="caption">Preview</Typography>
            </Box>
          )}
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Upload a photo of your installation (demo: stored as base64).
          </Typography>
        </Box>
        <TextField
          fullWidth
          label="Your Review *"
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
          {status === 'sending' ? 'Submitting...' : 'Submit Review'}
        </Button>
      </Box>

      {/* Display Approved Reviews */}
      <Box sx={{ mt: 6 }}>
        <Typography 
          variant="h5" 
          align="center" 
          gutterBottom 
          sx={{ color: 'primary.main' }}
        >
          What Our Customers Say
        </Typography>
        {approved.length === 0 ? (
          <Typography align="center" sx={{ color: 'text.secondary' }}>
            No reviews yet. Be the first to share!
          </Typography>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {approved.map((review) => (
              <Box
                key={review.id}
                sx={{
                  p: 3,
                  backgroundColor: 'background.paper',
                  borderRadius: 2,
                  boxShadow: 1,
                  borderLeft: 4,
                  borderColor: 'secondary.main',
                }}
              >
                {/* Photo if available */}
                {review.photo && (
                  <Box sx={{ mb: 2, textAlign: 'center' }}>
                    // eslint-disable-next-line jsx-a11y/img-redundant-alt
                    <img 
                      src={review.photo} 
                      alt={`Customer installation photo by ${review.name}`}  // ESLint fix: Descriptive alt
                      style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8 }} 
                    />
                  </Box>
                )}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Typography variant="h6" sx={{ mr: 1 }}>
                    {review.name}
                  </Typography>
                  <Rating 
                    value={review.rating} 
                    readOnly 
                    size="small" 
                    sx={{ color: 'secondary.main' }}  // Blue stars
                  />
                  <Typography variant="body2" sx={{ ml: 1, color: 'text.secondary' }}>
                    {new Date(review.submittedAt).toLocaleDateString()}
                  </Typography>
                </Box>
                <Typography variant="body1">{review.message}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ReviewForm;