import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addcart } from './Redux/slices/cartslices';
import RatingStar from './RatingStar';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import './Allproducthere.css';

const Allproducthere = () => {
    const dispatch = useDispatch();
    const data = useSelector(state => state.allcart.products);
    const [selectedCategory, setSelectedCategory] = useState(null); // State to track selected category


    const navigate = useNavigate();

    const add = (item) => {
        dispatch(addcart(item));
        toast.success(`${item.title} added to cart`, {
          onClick: () => {
            navigate("/cartdatapage"); // Redirect to the shopping cart page
          },
          position: "bottom-right",
         
        });
      };

    const handleCategoryClick = (category) => {
        setSelectedCategory(category);
    };

    return (
        <div className='all-products'>
            <ToastContainer  /> 
            <div className='all-products-layout'>
                <div className='product-filter'>
                    <span className='product-filter-label'>Shop by category</span>
                    <div className='product-filter-buttons'>
                        {[
                            ['macbook', 'Macbook'],
                            ['towel', 'Towel'],
                            ['headphone', 'Headphone'],
                            ['tablet', 'Tablet'],
                            ['homepod', 'HomePod'],
                        ].map(([category, label]) => (
                            <button key={category}
                                className={selectedCategory === category ? 'active' : ''}
                                onClick={() => handleCategoryClick(category)}>{label}</button>
                        ))}
                        <button className={!selectedCategory ? 'active' : ''}
                            onClick={() => handleCategoryClick(null)}>Show all</button>
                    </div>
                </div>
                <div className='product-grid'>
                        {data && data
                            .filter(item => !selectedCategory || item.category === selectedCategory)
                            .map((item, i) => (
                                <article key={i} className="product-card">
                                        <Link to={`/cartdatapage/${item.id}`} className="product-card-image">
                                            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                                        </Link>
                                        <div className="product-card-body">
                                            <div className='product-card-top'>
                                                <h3>{item.title}</h3>
                                                <strong>${item.price}</strong>
                                            </div>
                                            <p>{item.desc}</p>
                                            <RatingStar />
                                            <button className='product-add-button' onClick={() => add(item)}>
                                                Add to cart <span aria-hidden="true">+</span>
                                            </button>
                                        </div>
                                </article>
                            ))}
                </div>
            </div>
        </div>
    );
};

export default Allproducthere;
