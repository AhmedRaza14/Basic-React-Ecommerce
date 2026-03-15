import { Link } from "react-router-dom";

function Navbar() {
  return (
    <ul
    style={{
      listStyle: 'none',
      backgroundColor: 'rgb(98 23 200)',
      textAlign: 'end',
      display: 'flex',
      justifyContent: 'flex-end',
      fontFamily: 'arial san-serif',
      fontSize: '20px',
      flexDirection: 'row',
      gap: '50px',
      marginLeft: '20px',
      marginRight: '20px',
      color: 'white',
      padding: '7px',
      borderRadius: '5px',
      paddingRight: '40px',
      
    }}
    >
      <li>
        <Link to="/"
        style={{
          color: 'white',
          textDecoration: 'none',
        }}
        >Home</Link>
      </li>

      <li>
        <Link to="/products"
        style={{
          textDecoration: 'none',
          color: 'white'
        }}
        >Products</Link>
      </li>
      <li>
        <Link to="/cart"
        style={{
          color: 'white'  ,
          textDecoration: 'none'
        }}
        >Carts</Link>
      </li>
      <li>
        <Link to="/checkout"
        style={{
          color: 'white',
          textDecoration: 'none'
        }}
        >CheckOut</Link>
      </li>
    </ul>
  );
}

export default Navbar;