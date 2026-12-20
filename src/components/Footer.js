import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    // Define data in JSON format
    const footerData = [
        {
            section: 'Department',
            links: [
                { label: 'Macbook', to: '/shop' },
                { label: 'Towel', to: '/shop' },
                { label: 'Headphone', to: '/shop' },
                { label: 'Tablet', to: '/shop' }
            ]
        },
        {
            section: 'About Us',
            links: [
                { label: 'Our story', to: '/' },
                { label: 'Shop', to: '/shop' },
                { label: 'Contact', to: '/contact' },
                { label: 'Account', to: '/login' }
            ]
        },
        {
            section: 'Services',
            links: [
                { label: 'Shopping', to: '/shop' },
                { label: 'Cart', to: '/cart' },
                { label: 'Checkout', to: '/checkout' },
                { label: 'Contact', to: '/contact' }
            ]
        },
        {
            section: 'Help',
            links: [
                { label: 'Help center', to: '/contact' },
                { label: 'Delivery', to: '/contact' },
                { label: 'Returns', to: '/contact' },
                { label: 'Payment', to: '/checkout' }
            ]
        }
    ];

    return (
        <div>
            <div className='container mt-5'>
                <div className='row'>
                    <div className='col-lg-4 col-md-6 col-12'>
                        <div className='row'>
                            <Link to="/" className="text-decoration-none fw-bold fs-2 text-dark mb-4">Shopcart<span className="text-success">.</span></Link>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                            <p>Accepted Payments</p>
                            <div className='pay_controls' style={{ gap: "10px" }}>
                                <div className='d-flex' style={{ gap: "10px" }}>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay1.png' alt="payment-1" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay2.png' alt="payment-2" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay3.png' alt="payment-3" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay4.png' alt="payment-4" />
                                    </div>
                                </div>


                                <div className='d-flex' style={{ gap: "10px" }}>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay5.png' alt="payment-5" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay6.png' alt="payment-6" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay7.png' alt="payment-7" />
                                    </div>
                                    <div className='sigle_cart_item'>
                                        <img src='/img/pay8.png' alt="payment-8" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {footerData.map((item, index) => (
                        <div key={index} className='col-lg-2 col-md-6 col-12'>
                            <div className='row'>
                                <div className='section_footer_heading'>
                                    <h4>{item.section}</h4>
                                </div>
                                <div className='section_footer_content d-flex flex-column' style={{marginTop:"20px"}}>
                                   
                                    {item.links.map((link, idx) => (
                                        <p key={idx} >
                                            <Link style={{textDecoration:"none", color:"black"}} to={link.to}>{link.label}</Link>
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Footer;
