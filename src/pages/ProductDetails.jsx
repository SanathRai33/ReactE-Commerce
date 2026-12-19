import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import productsArr from '../data/products';
import './ProductDetails.css';

function ProductDetails() {
    const { productId } = useParams();

    const product = productsArr.find(
        (item) => String(item.id) === productId
    );

    const images = product?.images?.length
        ? product.images
        : product ? [product.imageUrl] : [];

    const [selectedImage, setSelectedImage] = useState(0);

    if (!product) {
        return <h2 className="text-center mt-5">Product not found!</h2>;
    }

    return (
        <Container>
            <div className="product-details">
                <div className="product-gallery">
                    <div className="thumbnail-list">
                        {images.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={product.title}
                                onClick={() => setSelectedImage(index)}
                            />
                        ))}
                    </div>

                    <div className="main-product-image">
                        <img
                            src={images[selectedImage]}
                            alt={product.title}
                        />
                    </div>
                </div>

                <div className="product-information">
                    <h2>{product.title}</h2>
                    <h3>${product.price}</h3>
                </div>

                <div className="product-reviews">
                    <h2>Customer Reviews</h2>

                    {product.reviews?.length ? (
                        product.reviews.map((review) => (
                            <div key={review.id} className="review">
                                <h5>{review.name}</h5>
                                <p>Rating: {review.rating}/5</p>
                                <p>{review.comment}</p>
                            </div>
                        ))
                    ) : (
                        <p>No reviews available yet.</p>
                    )}
                </div>
            </div>
        </Container>
    );
}

export default ProductDetails;