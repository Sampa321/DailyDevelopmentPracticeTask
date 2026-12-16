import React from 'react'

export default function ProductCard({product}) {
  return (
    <div className='product-card'>
      <h2>{product.id}</h2>
      <img src={product.thumbnail} alt=""/>
      <span className='product-title'>{product.title}</span>
      <button>Go</button>
    </div>
  )
}
