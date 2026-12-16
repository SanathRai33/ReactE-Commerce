import { useState } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import Cart from './components/Cart';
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
      <ProductList />
      <Footer />
      {showCart && <Cart onClose={handleCartClose} />}
    </>
  );
}

export default App;