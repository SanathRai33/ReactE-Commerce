import Navbar from './components/Navbar';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className='App'>
      <Navbar />
      <Header />
      <ProductList />
      <Footer />
    </div>
  );
}

export default App;