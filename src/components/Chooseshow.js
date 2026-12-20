import React from 'react'
import { Link } from 'react-router-dom'

const Chooseshow = ({ image, title, desc }) => {
  return (
    <Link to="/shop" className='d-flex align-items-center font_bold text-decoration-none text-dark' style={{gap:"13px",background:"#f5f6f6",padding:"20px"}}>
      <img src={image} alt='title' className='chose_img' />
      <div className='choosenow_center'>
        <h4 className='mb-0'>{title}</h4>
        <p className='mb-0'>{desc}</p>
      </div>
    </Link>
  )
}

export default Chooseshow
