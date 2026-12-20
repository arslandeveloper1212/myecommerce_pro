import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearCart } from '../Redux/slices/cartslices';
import './Checkout.css';

const Checkout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cart, totalPrice } = useSelector(state => state.allcart);
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        address: '',
        city: '',
        postal: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
    });

    useEffect(() => {
        if (cart.length === 0 && !success) navigate('/cartdatapage', { replace: true });
    }, [cart.length, navigate, success]);

    const totals = useMemo(() => {
        const subtotal = Number(totalPrice) || 0;
        const tax = subtotal * .05;
        return {
            subtotal,
            tax,
            total: subtotal + tax,
        };
    }, [totalPrice]);

    const updateForm = (event) => {
        const { name, value } = event.target;
        setForm(previous => ({ ...previous, [name]: value }));
        setErrors(previous => ({ ...previous, [name]: '' }));
    };

    const formatCardNumber = (value) => value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

    const handleCardNumber = (event) => {
        setForm(previous => ({ ...previous, cardNumber: formatCardNumber(event.target.value) }));
        setErrors(previous => ({ ...previous, cardNumber: '' }));
    };

    const handleExpiry = (event) => {
        let value = event.target.value.replace(/\D/g, '').slice(0, 4);
        if (value.length > 2) value = `${value.slice(0, 2)} / ${value.slice(2)}`;
        setForm(previous => ({ ...previous, expiry: value }));
        setErrors(previous => ({ ...previous, expiry: '' }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = {};
        ['name', 'email', 'address', 'city', 'postal'].forEach(field => {
            if (!form[field].trim()) nextErrors[field] = 'Required';
        });
        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email';

        if (paymentMethod === 'card') {
            if (!form.cardName.trim()) nextErrors.cardName = 'Required';
            if (form.cardNumber.replace(/\s/g, '').length !== 16) nextErrors.cardNumber = 'Enter 16 digits';
            if (!/^(\d{2}) \/ (\d{2})$/.test(form.expiry)) nextErrors.expiry = 'Use MM / YY';
            if (!/^\d{3,4}$/.test(form.cvv)) nextErrors.cvv = '3–4 digits';
        }

        if (Object.keys(nextErrors).length) {
            setErrors(nextErrors);
            return;
        }

        setSuccess(true);
        dispatch(clearCart());
    };

    if (success) {
        return (
            <main className="checkout-page checkout-success">
                <div className="checkout-success-card">
                    <span className="success-icon" aria-hidden="true">✓</span>
                    <span className="checkout-kicker">Payment complete</span>
                    <h1>Thank you, {form.name.split(' ')[0]}!</h1>
                    <p>Your order has been confirmed. A receipt has been prepared for <b>{form.email}</b>.</p>
                    <div className="success-order">
                        <span>Order number</span>
                        <strong>SC-{Date.now().toString().slice(-7)}</strong>
                    </div>
                    <Link to="/" className="checkout-primary">Continue shopping <span aria-hidden="true">→</span></Link>
                </div>
            </main>
        );
    }

    return (
        <main className="checkout-page">
            <div className="container">
                <header className="checkout-header">
                    <span className="checkout-kicker">Secure checkout</span>
                    <h1>Complete your order</h1>
                    <p>Review your details and choose a payment method.</p>
                    <div className="checkout-steps" aria-label="Checkout progress">
                        <span className="complete">Cart</span><i>→</i>
                        <span className="complete">Details</span><i>→</i>
                        <span className="active">Payment</span>
                    </div>
                </header>

                <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
                    <section className="checkout-form">
                        <div className="checkout-section">
                            <div className="checkout-section-heading">
                                <span>01</span>
                                <div><h2>Contact details</h2><p>We'll send your order updates here.</p></div>
                            </div>
                            <div className="checkout-fields">
                                <label>Full name<input name="name" value={form.name} onChange={updateForm} autoComplete="name" />
                                    {errors.name && <small>{errors.name}</small>}</label>
                                <label>Email address<input type="email" name="email" value={form.email} onChange={updateForm} autoComplete="email" />
                                    {errors.email && <small>{errors.email}</small>}</label>
                            </div>
                        </div>

                        <div className="checkout-section">
                            <div className="checkout-section-heading">
                                <span>02</span>
                                <div><h2>Delivery address</h2><p>Where should we send your order?</p></div>
                            </div>
                            <div className="checkout-fields checkout-fields-three">
                                <label className="checkout-wide">Street address<input name="address" value={form.address} onChange={updateForm} autoComplete="street-address" />
                                    {errors.address && <small>{errors.address}</small>}</label>
                                <label>City<input name="city" value={form.city} onChange={updateForm} autoComplete="address-level2" />
                                    {errors.city && <small>{errors.city}</small>}</label>
                                <label>Postal code<input name="postal" value={form.postal} onChange={updateForm} autoComplete="postal-code" />
                                    {errors.postal && <small>{errors.postal}</small>}</label>
                            </div>
                        </div>

                        <div className="checkout-section">
                            <div className="checkout-section-heading">
                                <span>03</span>
                                <div><h2>Payment method</h2><p>Choose how you'd like to pay.</p></div>
                            </div>
                            <div className="payment-methods">
                                <button type="button" className={paymentMethod === 'card' ? 'active' : ''}
                                    onClick={() => setPaymentMethod('card')}>
                                    <span>Card</span><b>Visa · Mastercard</b>
                                </button>
                                <button type="button" className={paymentMethod === 'cod' ? 'active' : ''}
                                    onClick={() => setPaymentMethod('cod')}>
                                    <span>Cash on delivery</span><b>Pay when your order arrives</b>
                                </button>
                            </div>

                            {paymentMethod === 'card' && (
                                <div className="card-fields">
                                    <label className="checkout-wide">Name on card<input name="cardName" value={form.cardName}
                                        onChange={updateForm} autoComplete="cc-name" placeholder="Name shown on card" />
                                        {errors.cardName && <small>{errors.cardName}</small>}</label>
                                    <label className="checkout-wide">Card number<input name="cardNumber" value={form.cardNumber}
                                        onChange={handleCardNumber} inputMode="numeric" autoComplete="cc-number"
                                        placeholder="0000 0000 0000 0000" />
                                        {errors.cardNumber && <small>{errors.cardNumber}</small>}</label>
                                    <label>Expiry<input name="expiry" value={form.expiry} onChange={handleExpiry}
                                        inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" />
                                        {errors.expiry && <small>{errors.expiry}</small>}</label>
                                    <label>Security code<input name="cvv" value={form.cvv} onChange={updateForm}
                                        inputMode="numeric" autoComplete="cc-csc" maxLength="4" placeholder="CVV" />
                                        {errors.cvv && <small>{errors.cvv}</small>}</label>
                                </div>
                            )}
                        </div>
                    </section>

                    <aside className="checkout-summary">
                        <span>Order summary</span>
                        <h2>Your order</h2>
                        <div className="checkout-items">
                            {cart.map(item => (
                                <div className="checkout-item" key={item.id}>
                                    <img src={item.image} alt="" />
                                    <div><b>{item.title}</b><small>Qty {item.quantity}</small></div>
                                    <strong>${(parseFloat(item.price) * item.quantity).toFixed(2)}</strong>
                                </div>
                            ))}
                        </div>
                        <div className="checkout-totals">
                            <div><span>Subtotal</span><strong>${totals.subtotal.toFixed(2)}</strong></div>
                            <div><span>Delivery</span><strong>Free</strong></div>
                            <div><span>Tax</span><strong>${totals.tax.toFixed(2)}</strong></div>
                            <div className="checkout-total"><span>Total</span><strong>${totals.total.toFixed(2)}</strong></div>
                        </div>
                        <button type="submit" className="checkout-primary">
                            {paymentMethod === 'card' ? 'Pay securely' : 'Place order'} <span aria-hidden="true">→</span>
                        </button>
                        <p className="checkout-security">🔒 Your payment details are encrypted and secure.</p>
                    </aside>
                </form>
            </div>
        </main>
    );
};

export default Checkout;
