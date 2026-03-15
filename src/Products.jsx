import React from 'react'

const Products = ({ cart, addToCart }) => {
  const products = [
      {
        id: 1,
        name: 'Product 1',
        price: 19.99,
        },
        {
        id: 2,
        name: 'Product 2',
        price: 29.99,
        },
        {
        id: 3,
        name: 'Product 3',
        price: 39.99,
        },
        {
        id: 4,
        name: 'Product 4',
        price: 49.99,
        },
        {
        id: 5,
        name: 'Product 5',
        price: 59.99,
        },
        {
        id: 6,
        name: 'Product 6',
        price: 69.99,
        },
        {
        id: 7,
        name: 'Product 7',
        price: 79.99,
        },
        {
        id: 8,
        name: 'Product 8',
        price: 89.99,
        },
        {
        id: 9,
        name: 'Product 9',
        price: 99.99,
        },{
        id: 10,
        name: 'Product 10',
        price: 109.99,
        },
        {
        id: 11,
        name: 'Product 11',
        price: 119.99,
        },
        {
        id: 12,
        name: 'Product 12',
        price: 129.99,
        },
    ]
  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '16px',
    padding: '10px',
    margin: '45px auto',
    listStyle: 'none',
    maxWidth: '1100px',
  }

  const cardStyle = {
    flex: '1 1 220px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    padding: '16px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    background: '#fff',
    minWidth: '220px',
  }

  const buttonStyle = {
    marginTop: '12px',
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid rgba(0,0,0,0.1)',
    background: 'rgb(95 23 200)',
    color: '#fff',
    fontSize: '1rem',
    cursor: 'pointer',
  }

  return (
    <div>
      <h1>Products</h1>
      <ul style={listStyle}>
        {products.map((product) => (
          <li key={product.id} style={cardStyle}>
            <h2 style={{ margin: '0 0 8px' }}>{product.name}</h2>
            <p style={{ margin: 0, fontWeight: 600 }}>${product.price.toFixed(2)}</p>
            <button style={buttonStyle} onClick={() => addToCart(product)}>
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Products