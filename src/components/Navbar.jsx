import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

function Navbar({ onCartClick }) {
    const { cartCount } = useCart();

    return (
        <BootstrapNavbar variant="dark" className="store-navbar">
            <Container fluid>
                <Nav className="mx-auto">
                    <Nav.Link href="#home">HOME</Nav.Link>
                    <Nav.Link href="#store">STORE</Nav.Link>
                    <Nav.Link href="#about">ABOUT</Nav.Link>
                </Nav>

                <button className="cart-btn" onClick={onCartClick}>
                    Cart {cartCount}
                </button>
            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;