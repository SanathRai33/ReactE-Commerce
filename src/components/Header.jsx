import { Container, Button } from 'react-bootstrap';

function Header({ isHome = false }) {
    return (
        <header className={`store-header ${isHome ? 'home-header' : ''}`}>
            <Container fluid>
                <h1>The Generics</h1>

                {isHome && (
                    <div className="hero-actions">
                        <Button variant="outline-info" className="latest-album-btn">
                            Get our Latest Album
                        </Button>

                        <button className="play-btn" aria-label="Play">
                            <span></span>
                        </button>
                    </div>
                )}
            </Container>
        </header>
    );
}

export default Header;