import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div
    style={{

      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      gap: '50px',

    }}
    >
      <h1
      style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: '2rem',

        fontWeight: 'bold',
        color: 'rgb(95 23 200)'
      }}
      >Basic React E-Commerce</h1>
      <button
        style={{
          border: '1px solid rgb(95 23 200)',
          borderRadius: '5px',
          padding: '10px 20px',
          fontSize: '1.2rem',
          color: '#fff',
          backgroundColor: 'rgb(95 23 200)',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgb(255 255 255)'
          e.currentTarget.style.color = 'rgb(95 23 200)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgb(95 23 200)'
          e.currentTarget.style.color = '#fff'
        }}
        onClick={() => navigate('/products')}
      >
        Get Started
      </button>
    </div>
  )
}

export default Home