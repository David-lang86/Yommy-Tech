import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import Header from './components/Header';
import Home from './pages/Home';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './pages/Testimonials';
import ContactForm from './components/ContactForm';
import AdminReviews from './components/AdminReviews';



function App() {
  return (
    <Provider store={store}>
      <Router>
        {/* 🔹 Header appears on all pages */}
        <Header />

        {/* 🔹 Main content area */}
        <main style={{ marginTop: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/admin-reviews" element={<AdminReviews />} />
          </Routes>
        </main>
        {/* Floating WhatsApp Button */}
<a
  href="https://wa.me/2348107471384?text=Hello%20Yommy%20Tech%2C%20I%20need%20your%20service"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    backgroundColor: "#25D366",
    color: "white",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "30px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    zIndex: 9999,
    textDecoration: "none",
  }}
>
  💬
</a>
      </Router>
    </Provider>
  );
}

export default App;
