import React from 'react'

const Checkout = () => {
  const handleSubmit = (event) => {
    event.preventDefault()
    window.alert('Thank you! Your order has been placed.')
  }

  return (
    <div className="checkout">
      <div className="checkout-card">
        <h1>Checkout</h1>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" required placeholder="Jane Doe" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" required placeholder="jane@example.com" />
          </div>

          <div className="form-group">
            <label htmlFor="address">Shipping address</label>
            <input id="address" name="address" type="text" required placeholder="123 Main St" />
          </div>

          <button className="checkout-button" type="submit">
            Place order
          </button>
        </form>
      </div>
    </div>
  )
}

export default Checkout