import { Card, Button } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

function ProductCard({ title, price, imageUrl }) {
    const { addItem } = useCart();

    const product = { title, price, imageUrl };

    return (
        <Card className="product-card border-0">
            <Card.Body>
                <Card.Title className="product-title">
                    {title}
                </Card.Title>

                <Card.Img
                    variant="top"
                    src={imageUrl}
                    alt={title}
                    className="product-image"
                />

                <div className="product-footer">
                    <span>${price}</span>
                    <Button variant="info" className="add-btn" onClick={() => addItem(product)}>
                        ADD TO CART
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;