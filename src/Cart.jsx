import React from 'react'

const Cart = ({ cart = [] }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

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
    flex: '1 1 260px',
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '18px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
    background: '#fff',
    minWidth: '260px',
  }

  return (
    <div style={{ padding: '24px' }}>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty. Add some products to continue.</p>
      ) : (
        <>
          <p style={{ fontWeight: 600, marginBottom: '18px' }}>
            {cart.length} item{cart.length === 1 ? '' : 's'} · Total: ${total.toFixed(2)}
          </p>
          <ul style={listStyle}>
            {cart.map((item, index) => (
              <li key={`${item.id}-${index}`} style={cardStyle}>
                <h2 style={{ margin: '0 0 8px' }}>{item.name}</h2>
                <p style={{ margin: 0, fontWeight: 600 }}>${item.price.toFixed(2)}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default Cart