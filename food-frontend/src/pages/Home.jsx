import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <h2>FoodExpress</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/foods">Foods</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </nav>

      <div className="hero">
        <h1>Order Your Favorite Food Online</h1>
        <p>Fresh • Fast • Delicious</p>

        <Link to="/foods">
          <button>Explore Menu</button>
        </Link>
      </div>

      <div className="features">
        <div className="card">
          <h3>Fast Delivery</h3>
          <p>Get food delivered in minutes.</p>
        </div>

        <div className="card">
          <h3>Best Restaurants</h3>
          <p>Choose from top-rated restaurants.</p>
        </div>

        <div className="card">
          <h3>Easy Payments</h3>
          <p>Secure online payment options.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;