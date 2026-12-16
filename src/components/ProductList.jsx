import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';
import productsArr from '../data/products';

function ProductList() {
    return (
        <section className="products-section" id="store">
            <Container fluid>
                <h2 className="section-title">MUSIC</h2>

                <Row className="g-4">
                    {productsArr.map((product) => (
                        <Col key={product.title} xs={12} md={6}>
                            <ProductCard
                                title={product.title}
                                price={product.price}
                                imageUrl={product.imageUrl}
                            />
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default ProductList;