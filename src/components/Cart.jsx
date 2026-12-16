import { createPortal } from 'react-dom';
import { Button } from 'react-bootstrap';
import CartItem from './CartItem';
import { useCart } from '../context/CartContext';

function Cart({ onClose }) {
    const { cartItems, removeItem } = useCart();

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return createPortal(
        <div className="cart-backdrop" onClick={onClose}>
            <div
                className="cart-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="close-btn" onClick={onClose}>
                    X
                </button>

                <h2 className="cart-heading">CART</h2>

                <div className="cart-table-heading">
                    <span>ITEM</span>
                    <span>PRICE</span>
                    <span>QUANTITY</span>
                </div>

                <div className="cart-items">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart">Your cart is empty!</p>
                    ) : (
                        cartItems.map((item) => (
                            <CartItem
                                key={item.title}
                                item={item}
                                onRemove={removeItem}
                            />
                        ))
                    )}
                </div>

                <div className="cart-total">
                    <strong>Total</strong>
                    <span>${totalAmount.toFixed(2)}</span>
                </div>

                <div className="purchase-btn">
                    <Button variant="info" disabled={cartItems.length === 0}>
                        PURCHASE
                    </Button>
                </div>
            </div>
        </div>,
        document.getElementById('cart-modal-backdrop')
    );
}

export default Cart;