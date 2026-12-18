
import { useState } from 'react';
import { Switch, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Home from './pages/Home';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import './App.css';

function App() {
  const [showCart, setShowCart] = useState(false);

  const handleCartOpen = () => setShowCart(true);
  const handleCartClose = () => setShowCart(false);

  return (
    <>
      <Navbar onCartClick={handleCartOpen} />

      <Switch>
        <Route path="/" exact>
          <Header isHome />
          <Home />
        </Route>

        <Route path="/store">
          <Header />
          <ProductList />
        </Route>

        <Route path="/about.html">
          <Header />
          <About />
        </Route>

        <Route path="/contact-us">
          <Header />
          <ContactUs />
        </Route>
      </Switch>

      <Footer />

      {showCart && <Cart onClose={handleCartClose} />}
    </>
  );
}

export default App;
