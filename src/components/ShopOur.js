import React from 'react'
import { Link } from 'react-router-dom'
import data from './data'

const ShopOur = () => {
    return (
        <div className="category-grid">
            {data.map((item) => (
                <Link key={item.title} to="/shop" className="category-card">
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                    <span>{item.title}</span>
                    <b aria-hidden="true">→</b>
                </Link>
            ))}
        </div>
    )
}

export default ShopOur
