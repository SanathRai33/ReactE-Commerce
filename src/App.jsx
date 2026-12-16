import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import Cart from './components/Cart';
import About from './pages/About';
import './App.css';

function App() {
  const [showCart, setShowCart] = useState(false);

  const handleCartOpen = () => {
    setShowCart(true);
  };

  const handleCartClose = () => {
    setShowCart(false);
  };

  return (
    <>
      <Navbar onCartClick={handleCartOpen} />
      <Header />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/store" element={<ProductList />} />
        <Route path="/about.html" element={<About />} />
      </Routes>
      <Footer />

      {showCart && <Cart onClose={handleCartClose} />}
    </>
  );
}

export default App;