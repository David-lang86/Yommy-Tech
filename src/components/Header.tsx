import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Drawer, 
  List, 
  ListItem, 
  IconButton, 
  Box 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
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

          {/* Logo + Company Name */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: '#2C2C2C',
              flexGrow: 1
            }}
          >
            <Box
              component="img"
              src="/logo.png" // ensure logo.png is in /public
              alt="Yommy-Tech Logo"
              sx={{
                width: 45,
                height: 45,
                mr: 1,
                borderRadius: '8px',
                border: '1px solid #CD7F32'
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                letterSpacing: 0.5,
                color: '#CD7F32',
                textShadow: '1px 1px 2px rgba(0,0,0,0.4)'
              }}
            >
              Yommy-Tech Innovations
            </Typography>
          </Box>

          {/* Contact Info */}
          <Typography 
            variant="body2" 
            sx={{ 
              display: { xs: 'none', sm: 'block' },
              color: '#2C2C2C',
              mr: 2
            }}
          >
            Call: 08107471384 | Chukwuebukadavid944@gmail.com
          </Typography>

          {/* Desktop Navigation with Bronze Glow on Hover */}
          {navItems.map((item) => (
            <Typography
              key={item.label}
              component={Link}
              to={item.path}
              sx={{
                ml: 2,
                textDecoration: 'none',
                color: '#2C2C2C',
                fontWeight: 500,
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#CD7F32',
                  textShadow: '0 0 8px #CD7F32, 0 0 15px rgba(205,127,50,0.6)'
                },
                display: { xs: 'none', sm: 'block' }
              }}
            >
              {item.label}
            </Typography>
          ))}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer Menu */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { sm: 'block', xs: 'block' } }}
      >
        <List>
          {navItems.map((item) => (
            <ListItem
              key={item.label}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
            >
              {item.label}
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
};

export default Header;
