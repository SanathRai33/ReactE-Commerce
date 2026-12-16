import {
    Container,
    Nav,
    Navbar as BootstrapNavbar,
} from 'react-bootstrap';

import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar({ onCartClick }) {
    const { cartCount } = useCart();

    return (
        <BootstrapNavbar className="store-navbar" variant="dark">
            <Container fluid>
                <Nav className="mx-auto">
                    <Nav.Link as={NavLink} to="/" end>
                        HOME
                    </Nav.Link>

                    <Nav.Link as={NavLink} to="/store">
                        STORE
                    </Nav.Link>

                    <Nav.Link as={NavLink} to="/about.html">
                        ABOUT
                    </Nav.Link>
                </Nav>

                <button className="cart-btn" onClick={onCartClick}>
                    Cart {cartCount}
                </button>
            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;