const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: "$299.99",
    stock: "45 in stock",
    rating: "4.5 (234)",
    image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&w=800&q=80",



    desc: "Premium noise-cancelling wireless headphones with 30-hour battery life"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: "$399.99",
    stock: "32 in stock",
    rating: "4.3 (156)",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
    desc: "Fitness tracking smartwatch with heart rate monitor and GPS"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Sports",
    price: "$129.99",
    stock: "78 in stock",
    rating: "4.7 (445)",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    desc: "Lightweight running shoes with advanced cushioning technology"
  },
  {
    id: 4,
    name: "Coffee Maker",
    category: "Home",
    price: "$89.99",
    stock: "23 in stock",
    rating: "4.4 (89)",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    desc: "Programmable coffee maker with thermal carafe and auto-brew feature"
  },
  {
    id: 5,
    name: "Yoga Mat",
    category: "Sports",
    price: "$34.99",
    stock: "156 in stock",
    rating: "4.6 (210)",
    image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
    desc: "Eco-friendly non-slip yoga mat for all workouts"
  },
  {
    id: 6,
    name: "Backpack",
    category: "Accessories",
    price: "$59.99",
    stock: "64 in stock",
    rating: "4.5 (132)",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    desc: "Durable everyday backpack with laptop compartment"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: "$79.99",
    stock: "40 in stock",
    rating: "4.8 (310)",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",

    desc: "Portable waterproof Bluetooth speaker with deep bass"
  },
  {
    id: 8,
    name: "Desk Lamp",
    category: "Home",
    price: "$49.99",
    stock: "52 in stock",
    rating: "4.2 (95)",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    desc: "Modern LED desk lamp with adjustable brightness"
  }
];

function Products() {
  return (
    <div className="px-12 py-10 bg-gray-50 min-h-screen">

      {/* Heading */}
      <h1 className="text-4xl font-semibold mb-2">Products</h1>
      <p className="text-gray-500 mb-8">
        Browse our collection of quality products
      </p>

      {/* Search + Filters */}
      <div className="flex gap-4 mb-10">

        <input
          placeholder="Search products..."
          className="flex-1 p-3 border rounded-lg"
        />

        <select className="p-3 border rounded-lg">
          <option>All</option>
          <option>Electronics</option>
          <option>Sports</option>
          <option>Home</option>
          <option>Accessories</option>
        </select>

        <select className="p-3 border rounded-lg">
          <option>Featured</option>
          <option>Latest</option>
          <option>Top Rated</option>
        </select>

      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-4 gap-8">

        {products.map(product => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition"
          >

            <img
              src={product.image}
              className="w-full h-60 object-cover rounded-t-xl"
            />

            <div className="p-5">

              <span className="bg-black text-white px-3 py-1 rounded-full text-sm">
                {product.category}
              </span>

              <h2 className="text-xl font-semibold mt-3">
                {product.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {product.desc}
              </p>

              <p className="text-yellow-500 mt-2">
                ⭐ {product.rating}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold">
                  {product.price}
                </span>

                <span className="text-gray-500 text-sm">
                  {product.stock}
                </span>
              </div>

              <button className="w-full mt-4 bg-black text-white py-3 rounded-xl">
                🛒 Add to Cart
              </button>

            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Products
