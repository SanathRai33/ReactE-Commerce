import { Container, Nav, Navbar as BootstrapNavbar } from 'react-bootstrap';

function Navbar() {
    return (
        <BootstrapNavbar bg="dark" variant="dark" className="store-navbar">
            <Container>
                <Nav className="mx-auto">
                    <Nav.Link href="#home">HOME</Nav.Link>
                    <Nav.Link href="#store">STORE</Nav.Link>
                    <Nav.Link href="#about">ABOUT</Nav.Link>
                </Nav>

                <button className="cart-btn">
                    Cart <span>0</span>
                </button>
            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;