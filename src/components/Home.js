// components/Home.js
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to the Home Page</h1>
      <Link to="/login">
        <button>Go to Login</button>
      </Link>
    </div>
  );
}
