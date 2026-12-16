import { Button, Image } from 'react-bootstrap';

function CartItem({ item, onRemove }) {
    return (
        <div className="cart-item">
            <div className="cart-item-details">
                <Image
                    src={item.imageUrl}
                    alt={item.title}
                    className="cart-item-image"
                />

                <span>{item.title}</span>
            </div>

            <span>${item.price}</span>

            <div className="cart-item-actions">
                <span>{item.quantity}</span>

                <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onRemove(item.title)}
                >
                    REMOVE
                </Button>
            </div>
        </div>
    );
}

export default CartItem;