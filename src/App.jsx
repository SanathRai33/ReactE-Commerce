import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import Cart from './components/Cart';

import Home from './pages/Home';
import About from './pages/About';

import './App.css';

function App() {
  const [showCart, setShowCart] = useState(false);

  const handleCartOpen = () => setShowCart(true);
  const handleCartClose = () => setShowCart(false);

  return (
    <>
      <Navbar onCartClick={handleCartOpen} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header isHome />
              <Home />
            </>
          }
        />

        <Route
          path="/store"
          element={
            <>
              <Header />
              <ProductList />
            </>
          }
        />

        <Route
          path="/about.html"
          element={
            <>
              <Header />
              <About />
            </>
          }
        />
      </Routes>

      <Footer />

      {showCart && <Cart onClose={handleCartClose} />}
    </>
  );
}

export default App;