function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-4 bg-white border-b">

      {/* Logo */}
      <div className="text-xl font-semibold flex items-center gap-2">
        📦 ShopHub
      </div>

      {/* Menu */}
      <div className="flex gap-8 text-gray-700 font-medium">
        <a href="#">Home</a>
        <a href="#">Products</a>
        <a href="#">Orders</a>
        <a href="#">Admin</a>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">
        <span className="text-xl">🛒</span>

        <button className="bg-black text-white px-5 py-2 rounded-xl">
          Login
        </button>
      </div>

    </div>
  )
}

export default Navbar
