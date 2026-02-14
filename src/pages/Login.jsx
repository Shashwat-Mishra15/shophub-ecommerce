import { Link } from "react-router-dom"

function Login() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-10 rounded-2xl w-[420px] shadow-sm border">

        <h2 className="text-xl font-semibold mb-1">Login</h2>

        <p className="text-gray-500 mb-6">
          Enter your credentials to access your account
        </p>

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

        {/* Remember + forgot */}
        <div className="flex justify-between items-center mb-5 text-sm">
          <div>
            <input type="checkbox" className="mr-2" />
            Remember me
          </div>

          <span className="text-blue-600 cursor-pointer">
            Forgot password?
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-black text-white py-3 rounded-xl font-medium">
          Login
        </button>

        {/* Signup link */}
        <p className="text-center text-gray-500 mt-6">
  Don’t have an account?{" "}
  <Link to="/register" className="text-blue-600">
    Sign up
  </Link>
</p>


      </div>
    </div>
  )
}

export default Login
