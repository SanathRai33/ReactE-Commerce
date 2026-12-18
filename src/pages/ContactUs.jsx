
import { useState } from 'react';
import classes from './ContactUs.module.css';

const FIREBASE_URL = 'https://react-e-commerce-6d684-default-rtdb.asia-southeast1.firebasedatabase.app/contact-us.json';

const ContactUs = () => {
    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        phone: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setUserDetails((prevDetails) => ({
            ...prevDetails,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setIsSubmitting(true);
        setMessage('');

        try {
            const response = await fetch(FIREBASE_URL, {
                method: 'POST',
                body: JSON.stringify(userDetails),
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error('Unable to submit your details.');
            }

            const data = await response.json();

            console.log('Contact details saved:', data);

            setMessage('Your details have been submitted successfully!');

            setUserDetails({
                name: '',
                email: '',
                phone: '',
            });
        } catch (error) {
            setMessage(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className={classes.contact}>
            <h1>Contact Us</h1>

            <form onSubmit={handleSubmit}>
                <div className={classes.control}>
                    <label htmlFor="name">Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        value={userDetails.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={classes.control}>
                    <label htmlFor="email">Email ID</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={userDetails.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={classes.control}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={userDetails.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>

                {message && <p>{message}</p>}
            </form>
        </section>
    );
};

export default ContactUs;
