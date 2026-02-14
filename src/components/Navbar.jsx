import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-4 bg-white border-b">

      <div className="text-xl font-semibold flex items-center gap-2">
        📦 ShopHub
      </div>

      <div className="flex gap-8 text-gray-700 font-medium">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/admin">Admin</Link>
      </div>

      <div className="flex items-center gap-5">
        <Link to="/cart">🛒</Link>

        <Link to="/login">
          <button className="bg-black text-white px-5 py-2 rounded-xl">
            Login
          </button>
        </Link>
      </div>

    </div>
  )
}

export default Navbar
