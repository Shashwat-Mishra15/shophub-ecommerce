function Register() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-10 rounded-2xl w-[420px] shadow-sm border">

        <h2 className="text-xl font-semibold mb-1">
          Create Account
        </h2>

        <p className="text-gray-500 mb-6">
          Sign up to start shopping with us
        </p>

        {/* Full Name */}
        <div className="mb-4">
          <label className="text-sm font-medium">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full mt-2 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="john.doe@example.com"
            className="w-full mt-2 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="********"
            className="w-full mt-2 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <label className="text-sm font-medium">Confirm Password</label>
          <input
            type="password"
            placeholder="********"
            className="w-full mt-2 p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Terms */}
        <div className="flex items-center mb-5 text-sm">
          <input type="checkbox" className="mr-2" />
          I agree to the
          <span className="text-blue-600 ml-1 mr-1 cursor-pointer">
            Terms of Service
          </span>
          and
          <span className="text-blue-600 ml-1 cursor-pointer">
            Privacy Policy
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-black text-white py-3 rounded-xl font-medium">
          Create Account
        </button>

        {/* Login link */}
        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer">
            Login
          </span>
        </p>

      </div>
    </div>
  )
}

export default Register
