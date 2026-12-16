import { useState } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import Cart from './components/Cart';
import initialCartElements from './data/cartElements';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState(initialCartElements);
  const [showCart, setShowCart] = useState(false);

  const handleCartOpen = () => {
    setShowCart(true);
  };

  const handleCartClose = () => {
    setShowCart(false);
  };

  const handleRemoveItem = (title) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.title !== title)
    );
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar onCartClick={handleCartOpen} cartCount={cartCount} />
      <Header />
      <ProductList />
      <Footer />
      {showCart && (
        <Cart cartItems={cartItems} onRemove={handleRemoveItem} onClose={handleCartClose} />
      )}
    </>
  );
}

export default App;