import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>FoodExpress</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/foods">Foods</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;