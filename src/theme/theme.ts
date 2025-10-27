import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#757575' }, // Metallic gray for aluminum theme
    secondary: { main: '#1976d2' }, // Blue accent for CTAs
    background: { default: '#f5f5f5' }, // Light gray background
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif', // Clean, readable font
    h1: { fontSize: '2.5rem', fontWeight: 300 }, // For headings
    body1: { lineHeight: 1.6 }, // For paragraphs
  },
  shape: { borderRadius: 8 }, // Slightly rounded edges for modern look
});