const cartItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 299.99,
    qty: 1,
    image: "https://cdn.pixabay.com/photo/2016/11/29/09/32/headphones-1868612_1280.jpg"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 399.99,
    qty: 2,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
  }
];

function Cart() {

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="px-12 py-10 bg-gray-50 min-h-screen">

      <h1 className="text-4xl font-semibold mb-10">
        Shopping Cart
      </h1>

      <div className="flex gap-10">

        {/* LEFT - CART ITEMS */}
        <div className="flex-1">

          {cartItems.map(item => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl shadow mb-6 flex items-center gap-6"
            >

              <img
                src={item.image}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-500">
                  ${item.price}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-4 mt-3">
                  <button className="px-3 py-1 border rounded">
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button className="px-3 py-1 border rounded">
                    +
                  </button>
                </div>
              </div>

              {/* Price */}
              <h3 className="text-xl font-semibold">
                ${(item.price * item.qty).toFixed(2)}
              </h3>

              {/* Remove */}
              <button className="text-red-500">
                Remove
              </button>

            </div>
          ))}

        </div>

        {/* RIGHT - ORDER SUMMARY */}
        <div className="w-[350px] bg-white p-8 rounded-xl shadow h-fit">

          <h2 className="text-xl font-semibold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-3">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between font-semibold text-lg mt-4">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="w-full mt-6 bg-black text-white py-3 rounded-xl">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  )
}

export default Cart
