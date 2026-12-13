import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  IconButton,
  Box,
  Button
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import WindowIcon from '@mui/icons-material/Window';
import BuildIcon from '@mui/icons-material/Build';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import StarIcon from '@mui/icons-material/Star';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/', icon: <HomeIcon sx={{ color: '#FFD700' }} /> },
  { label: 'About Us', path: '/about', icon: <InfoIcon sx={{ color: '#4FC3F7' }} /> },
  { label: 'Products', path: '/products', icon: <WindowIcon sx={{ color: '#FF9800' }} /> },
  { label: 'Services', path: '/services', icon: <BuildIcon sx={{ color: '#69F0AE' }} /> },
  { label: 'Gallery', path: '/gallery', icon: <PhotoLibraryIcon sx={{ color: '#CE93D8' }} /> },
  { label: 'Testimonials', path: '/testimonials', icon: <StarIcon sx={{ color: '#FF6E9A' }} /> },
  { label: 'Contact', path: '/contact', icon: <ContactPhoneIcon sx={{ color: '#FF5252' }} /> },
];

const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(90deg, #B0B0B0 0%, #E0E0E0 40%, #CD7F32 100%)',
          color: '#2C2C2C',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            component={Link}
            to="/"
            sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: '#2C2C2C', flexGrow: 1 }}
          >
            <Box
              component="img"
              src="/logo.png"
              alt="Yommy-Tech Logo"
              sx={{ width: 45, height: 45, mr: 1, borderRadius: '8px', border: '1px solid #CD7F32' }}
            />
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5, color: '#CD7F32', textShadow: '1px 1px 2px rgba(0,0,0,0.4)' }}>
              Yommy-Tech Innovations
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, color: '#2C2C2C', mr: 2 }}>
            Call: 08107471384 | Chukwuebukadavid944@gmail.com
          </Typography>

          {navItems.map((item) => (
            <Typography
              key={item.label}
              component={Link}
              to={item.path}
              sx={{
                ml: 2, textDecoration: 'none', color: '#2C2C2C', fontWeight: 500,
                transition: 'all 0.3s ease',
                '&:hover': { color: '#CD7F32', textShadow: '0 0 8px #CD7F32' },
                display: { xs: 'none', sm: 'block' }
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Toolbar>
      </AppBar>

      {/* COLORFUL MOBILE DRAWER MENU */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            width: '85%',
            maxWidth: 320,
            background: 'linear-gradient(180deg, #0A1F44 0%, #123A7D 50%, #C98A2B 100%)',
            color: 'white',
            boxSizing: 'border-box',
          },
        }}
      >
        {/* Top - Logo + Close Button */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ background: 'white', width: 60, height: 60, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 'bold', color: '#0A1F44', mx: 'auto' }}>YT</Box>
            <Typography sx={{ color: 'white', fontWeight: 700, mt: 1 }}>YUMMY-TECH</Typography>
            <Typography sx={{ color: '#FFD700', fontSize: 11, letterSpacing: 2 }}>INNOVATIONS</Typography>
          </Box>
          <IconButton onClick={handleDrawerToggle} sx={{ color: 'white', background: 'rgba(255,255,255,0.2)' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ px: 1 }}>
          {navItems.map((item) => (
            <ListItem
              key={item.label}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{
                color: 'white', fontSize: 18, fontWeight: 700, py: 1.5, px: 2, borderRadius: 2, mb: 0.5,
                '&:hover': { background: 'rgba(255,215,0,0.25)' }
              }}
            >
              <Box sx={{ mr: 2, display: 'flex' }}>{item.icon}</Box>
              {item.label}
            </ListItem>
          ))}
        </List>

        {/* Bottom CTA */}
        <Box sx={{ background: 'white', borderRadius: 3, p: 2, m: 2, mt: 'auto', textAlign: 'center' }}>
          <Typography sx={{ color: '#0A1F44', fontWeight: 800, mb: 1 }}>Need Aluminum Work?</Typography>
          <Typography sx={{ color: '#666', fontSize: 13, mb: 2 }}>Ondo, Ondo State, Nigeria</Typography>
          <Button fullWidth sx={{ background: '#25D366', color: 'white', fontWeight: 800, mb: 1 }} href="https://wa.me/2348107471384">
            Chat on WhatsApp
          </Button>
          <Button fullWidth sx={{ background: '#0A1F44', color: 'white', fontWeight: 800 }} href="tel:+2348107471384">
            Call Now
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

export default Header;
