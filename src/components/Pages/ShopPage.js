import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addcart } from '../Redux/slices/cartslices';
import RatingStar from '../RatingStar';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import '../Allproducthere.css';
import './ShopPage.css';

const ShopPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const allProducts = useSelector(state => state.allcart.products);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [sortOrder, setSortOrder] = useState('asc');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const add = (item) => {
        dispatch(addcart(item));
        toast.success(`${item.title} added to cart`, {
            onClick: () => navigate("/cartdatapage"),
            position: "bottom-right",
        });
    };

    const visibleProducts = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        const filtered = allProducts.filter(item => {
            const matchesCategory = !selectedCategory || item.category === selectedCategory;
            const matchesSearch = !query ||
                item.title.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);
            const matchesMin = minPrice === '' || parseFloat(item.price) >= parseFloat(minPrice);
            const matchesMax = maxPrice === '' || parseFloat(item.price) <= parseFloat(maxPrice);
            return matchesCategory && matchesSearch && matchesMin && matchesMax;
        });

        return [...filtered].sort((a, b) =>
            sortOrder === 'asc'
                ? parseFloat(a.price) - parseFloat(b.price)
                : parseFloat(b.price) - parseFloat(a.price)
        );
    }, [allProducts, maxPrice, minPrice, searchTerm, selectedCategory, sortOrder]);

    const clearFilters = () => {
        setSelectedCategory(null);
        setMinPrice('');
        setMaxPrice('');
        setSearchTerm('');
        setSortOrder('asc');
    };

    return (
        <main className="shop-page">
            <div className='container'>
                <ToastContainer />
                <header className="shop-header">
                    <span>Curated for you</span>
                    <h1>Find your next favorite</h1>
                    <p>Explore considered essentials, standout style, and everyday upgrades.</p>
                </header>

                <div className="shop-toolbar">
                    <label className="shop-search">
                        <span>Search</span>
                        <input type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products or categories" />
                    </label>
                    <label className="shop-sort">
                        <span>Sort by</span>
                        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                            <option value="asc">Price: Low to high</option>
                            <option value="desc">Price: High to low</option>
                        </select>
                    </label>
                    <div className="shop-result-count">{visibleProducts.length} products</div>
                </div>

                <div className="shop-layout">
                    <aside className="shop-filter">
                        <div className="shop-filter-heading">
                            <h2>Filters</h2>
                            <button onClick={clearFilters}>Clear all</button>
                        </div>
                        <div className="shop-filter-group">
                            <h3>Category</h3>
                            {[
                                ['macbook', 'Macbook'],
                                ['towel', 'Towel'],
                                ['headphone', 'Headphone'],
                                ['tablet', 'Tablet'],
                                ['homepod', 'HomePod'],
                            ].map(([category, label]) => (
                                <button key={category}
                                    className={selectedCategory === category ? 'active' : ''}
                                    onClick={() => setSelectedCategory(category)}>{label}</button>
                            ))}
                            <button className={!selectedCategory ? 'active' : ''}
                                onClick={() => setSelectedCategory(null)}>Show all</button>
                        </div>
                        <div className="shop-filter-group">
                            <h3>Price range</h3>
                            <div className="shop-price-fields">
                                <label>Min<input type="number" min="0" value={minPrice}
                                    onChange={(e) => setMinPrice(e.target.value)} placeholder="$0" /></label>
                                <label>Max<input type="number" min="0" value={maxPrice}
                                    onChange={(e) => setMaxPrice(e.target.value)} placeholder="$999" /></label>
                            </div>
                        </div>
                    </aside>

                    <section className="shop-products" aria-live="polite">
                        {visibleProducts.length > 0 ? (
                            <div className="product-grid">
                                {visibleProducts.map((item) => (
                                    <article key={item.id} className="product-card">
                                        <Link to={`/cartdatapage/${item.id}`} className="product-card-image">
                                            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                                        </Link>
                                        <div className="product-card-body">
                                            <div className="product-card-top">
                                                <h3>{item.title}</h3>
                                                <strong>${item.price}</strong>
                                            </div>
                                            <p>{item.desc}</p>
                                            <RatingStar />
                                            <button className="product-add-button" onClick={() => add(item)}>
                                                Add to cart <span aria-hidden="true">+</span>
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="shop-empty">
                                <h2>No matches found</h2>
                                <p>Try a different search or clear your filters.</p>
                                <button onClick={clearFilters}>Clear filters</button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
};

export default ShopPage;
