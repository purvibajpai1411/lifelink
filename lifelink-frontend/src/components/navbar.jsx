import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        🚑 LifeLink
      </h1>

      <div className="space-x-6">

        <Link to="/">
          Home
        </Link>

        <Link to="/donors">
          Donors
        </Link>

        <Link to="/hospitals">
          Hospitals
        </Link>

        <Link to="/login">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;