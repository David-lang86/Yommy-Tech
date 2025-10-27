import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Container,
  Rating,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { approveReview, rejectReview } from '../redux/slices/reviewsSlice';
import type { RootState } from '../redux/store';
import type { Review } from '../redux/slices/reviewsSlice';

const ADMIN_PASSWORD = 'admin123'; // Change in production for better security!

const AdminReviews: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPasswordDialog, setShowPasswordDialog] = useState(true);
  const [error, setError] = useState('');
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const dispatch = useDispatch();
  const { pending, approved } = useSelector((state: RootState) => state.reviews);

  // --- Password verification ---
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setShowPasswordDialog(false);
      setError('');
    } else {
      setError('Incorrect password. Try again.');
    }
  };

  // --- Approve a review ---
  const handleApprove = (id: string) => {
    dispatch(approveReview(id));
    console.log(`Approved review ${id}`);
  };

  // --- Open Reject Dialog ---
  const handleRejectOpen = (review: Review) => {
    setSelectedReview(review);
    setRejectReason('');
    setRejectDialogOpen(true);
  };

  // --- Confirm rejection ---
  const handleRejectConfirm = () => {
    if (selectedReview) {
      dispatch(rejectReview(selectedReview.id));
      console.log(`Rejected review ${selectedReview.id}`);
      setRejectDialogOpen(false);
      setSelectedReview(null);
    }
  };

  // --- Close Reject Dialog ---
  const handleRejectClose = () => {
    setRejectDialogOpen(false);
    setSelectedReview(null);
  };

  // --- If Admin not logged in yet ---
  if (showPasswordDialog) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom sx={{ color: 'primary.main' }}>
          Admin Login Required
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
          Enter the password to manage reviews.
        </Typography>

        <Box component="form" onSubmit={handlePasswordSubmit} sx={{ maxWidth: 300, mx: 'auto' }}>
          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Button type="submit" variant="contained" fullWidth color="secondary">
            Login
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
          Default password: admin123 (Change this in code for security)
        </Typography>
      </Container>
    );
  }

  // --- Admin Interface ---
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ color: 'primary.main' }}>
        Admin: Manage Reviews
      </Typography>
      <Typography variant="body1" align="center" gutterBottom sx={{ mb: 4, color: 'text.secondary' }}>
        Review pending submissions and approve/reject them. Approved reviews appear on the public Testimonials page.
      </Typography>

      {/* Stats Overview */}
      <Box sx={{ display: 'flex', justifyContent: 'space-around', mb: 4 }}>
        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Pending Reviews: {pending.length}</Typography>
        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>Approved Reviews: {approved.length}</Typography>
      </Box>

      {/* Pending Reviews List */}
      <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>Pending Reviews</Typography>
      {pending.length === 0 ? (
        <Alert severity="info" sx={{ mb: 4 }}>No pending reviews at the moment.</Alert>
      ) : (
        <List>
          {pending.map((review: Review) => (
            <Box key={review.id}>
              <ListItem alignItems="flex-start">
                <ListItemText
                  primary={
                    <>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {review.name}
                      </Typography>
                      <Rating value={review.rating} readOnly />
                    </>
                  }
                  secondary={review.message}
                />
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button variant="contained" color="success" onClick={() => handleApprove(review.id)}>
                    Approve
                  </Button>
                  <Button variant="outlined" color="error" onClick={() => handleRejectOpen(review)}>
                    Reject
                  </Button>
                </Box>
              </ListItem>
              <Divider sx={{ my: 1 }} />
            </Box>
          ))}
        </List>
      )}

      {/* Approved Reviews Section */}
      <Typography variant="h6" sx={{ mt: 4, mb: 2, color: 'primary.main' }}>Approved Reviews</Typography>
      {approved.length === 0 ? (
        <Alert severity="info">No approved reviews yet.</Alert>
      ) : (
        <List>
          {approved.map((review: Review) => (
            <Box key={review.id}>
              <ListItem alignItems="flex-start">
                <ListItemText
                  primary={
                    <>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {review.name}
                      </Typography>
                      <Rating value={review.rating} readOnly />
                    </>
                  }
                  secondary={review.message}
                />
              </ListItem>
              <Divider sx={{ my: 1 }} />
            </Box>
          ))}
        </List>
      )}

      {/* Reject Reason Dialog */}
      <Dialog open={rejectDialogOpen} onClose={handleRejectClose}>
        <DialogTitle>Reject Review</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Optionally add a reason for rejecting this review:
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Reason"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleRejectClose}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleRejectConfirm}>
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminReviews;
