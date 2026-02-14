function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-20 py-28">

        <h1 className="text-5xl font-semibold mb-6">
          Welcome to ShopHub
        </h1>

        <p className="text-lg max-w-xl mb-6">
          Discover amazing products at unbeatable prices.
          Shop the latest trends and enjoy fast, reliable shipping.
        </p>

        <div className="flex gap-4">
          <button className="bg-white text-gray-800 px-6 py-3 rounded-xl font-medium">
            Shop Now
          </button>

          <button className="bg-white/20 px-6 py-3 rounded-xl">
            Explore
          </button>
        </div>

      </div>

      {/* FEATURES SECTION */}
      <div className="grid grid-cols-3 gap-10 px-20 py-16 bg-gray-50">

        <div className="text-center">
          <div className="text-4xl mb-3">🚚</div>
          <h3 className="font-semibold">Free Shipping</h3>
          <p className="text-gray-500">On orders over $50</p>
        </div>

        <div className="text-center">
          <div className="text-4xl mb-3">🔒</div>
          <h3 className="font-semibold">Secure Payment</h3>
          <p className="text-gray-500">100% secure transactions</p>
        </div>

        <div className="text-center">
          <div className="text-4xl mb-3">📈</div>
          <h3 className="font-semibold">Best Quality</h3>
          <p className="text-gray-500">Premium products guaranteed</p>
        </div>

      </div>

    </div>
  )
}

export default Home
