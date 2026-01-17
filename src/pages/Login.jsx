import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isLogin", "true");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded shadow-md">
        <div className="border-b px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Login
          </h2>
          <p className="text-sm text-gray-500">
            Welcome back! Please login to your account
          </p>
        </div>
        <div className="px-6 py-6">
          <label className="block text-sm mb-1 text-gray-600">
            Email or Phone Number
          </label>
          <input
            type="text"
            placeholder="Enter your email or phone"
            className="w-full border px-3 py-2 mb-4 focus:outline-none focus:border-orange-500"
          />

          <label className="block text-sm mb-1 text-gray-600">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border px-3 py-2 mb-2 focus:outline-none focus:border-orange-500"
          />

          <div className="text-right mb-4">
            <span className="text-xs text-orange-500 cursor-pointer">
              Forgot Password?
            </span>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded font-medium"
          >
            LOGIN
          </button>
          <p className="text-sm text-center text-gray-600 mt-4">
            New to Daraz?{" "}
            <Link to="/signup" className="text-orange-500 font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
