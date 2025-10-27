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
      </Router>
    </Provider>
  );
}

export default App;
