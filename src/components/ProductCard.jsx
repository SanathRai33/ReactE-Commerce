import { Link } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
    const { addItem } = useCart();

    return (
        <Card className="product-card border-0">
            <Card.Body>
                <Link
                    to={`/product/${product.id}`}
                    className="text-decoration-none text-dark"
                >
                    <Card.Title className="product-title">
                        {product.title}
                    </Card.Title>

                    <Card.Img
                        variant="top"
                        src={product.images[0]}
                        alt={product.title}
                        className="product-image"
                    />
                </Link>

                <div className="product-footer">
                    <span>${product.price}</span>

                    <Button
                        variant="info"
                        className="add-btn"
                        onClick={() => addItem(product)}
                    >
                        ADD TO CART
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;