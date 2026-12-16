import { Card, Button } from 'react-bootstrap';

function ProductCard({ title, price, imageUrl }) {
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
                    <span>₹{price}</span>

                    <Button variant="info" className="add-btn">
                        ADD TO CART
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default ProductCard;