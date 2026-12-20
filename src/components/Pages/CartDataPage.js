import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCartTotal, removeItem, increaseItemQuantity, decreaseItemQuantity } from '../Redux/slices/cartslices';
import { Link, useNavigate } from 'react-router-dom';
import '../../assets/css/style.css'; // Import the CSS file
import './CartPage.css';

const CartDataPage = () => {
  const navigate = useNavigate();

  const { cart, totalQuantity, totalPrice } = useSelector((state) => state.allcart);
  const dispatch = useDispatch();
  const [itemsToShow, setItemsToShow] = useState(3); // State to track number of items to display

  const removeHere = (id) => {
    dispatch(removeItem(id));
  };

  useEffect(() => {
    dispatch(getCartTotal());
  }, [cart, dispatch]);

  const loadMoreItems = () => {
    setItemsToShow(itemsToShow + 5); // Increase the number of items to display by 3
  };

  const onLoginPage = () => {
    if (localStorage.getItem("user")) {
      // User is logged in, proceed to checkout
      navigate("/checkout");
    } else {
      // User is not logged in, redirect to login page
      navigate("/login", { state: { from: "/checkout" } });
    }
  };

  return (
    <main className="cart-page">
      <section className="shopping-cart dark">
        <div className="container">
          <div className="block-heading">
            <span>Almost yours</span>
            <h1>Shopping Cart</h1>
            <p>Review your picks, adjust quantities, and continue to checkout when you're ready.</p>
          </div>
          <div className="cart-content">
            {cart.length > 0 ? (
              <div className="cart-layout">
                  <div className="cart-items">
                      {cart.slice(0, itemsToShow).map((item, index) => (
                        <article key={index} className="cart-item">
                          <Link to={`/cart/${item.id}`} className="cart-item-image">
                            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                          </Link>
                          <div className="cart-item-info">
                            <div>
                              <Link className="cart-item-title" to={`/cart/${item.id}`}>{item.title}</Link>
                              <p>{item.desc}</p>
                              <strong>${item.price}</strong>
                            </div>
                            <div className="cart-item-actions">
                              <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                                <button aria-label="Decrease quantity" onClick={() => dispatch(decreaseItemQuantity(item.id))}>−</button>
                                <span>{item.quantity}</span>
                                <button aria-label="Increase quantity" onClick={() => dispatch(increaseItemQuantity(item.id))}>+</button>
                              </div>
                              <button className="remove-button" onClick={() => removeHere(item.id)}>Remove</button>
                            </div>
                          </div>
                        </article>
                      ))}
                  </div>
                  <aside className="cart-summary">
                    <span>Order summary</span>
                    <h2>Ready to checkout?</h2>
                    <div className="summary-row"><span>Items</span><strong>{totalQuantity}</strong></div>
                    <div className="summary-row summary-total"><span>Total</span><strong>${totalPrice}</strong></div>
                    <button className="checkout-button" onClick={onLoginPage}>Continue to checkout <span aria-hidden="true">→</span></button>
                    <p>Secure checkout · Free returns within 30 days</p>
                  </aside>
                {cart.length > itemsToShow && (
                  <button className="load-more-button" onClick={loadMoreItems}>Load more items</button>
                )}
              </div>
            ) : (
              <div className="empty-cart">
                <span aria-hidden="true">○</span>
                <h2>Your cart is waiting</h2>
                <p>Add a few favorites and they'll appear here.</p>
                <Link to="/shop" className="continue-shopping">Explore the shop <span aria-hidden="true">→</span></Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CartDataPage;
