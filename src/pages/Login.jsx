import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // Password toggle
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("session", JSON.stringify(user));
      toast.success("Login Successful 🎉", { position: "top-center" });
      setTimeout(() => navigate("/dashboard"), 1500);
    } else {
      toast.error("Invalid Credentials ❌", { position: "top-center" });
    }
  };

  const handleForgotPassword = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === resetEmail);

    if (user) {
      toast.success(
        `Password reset link sent to ${resetEmail} (simulated) 📧`,
        { position: "top-center" }
      );
      setShowForgot(false);
      setResetEmail("");
    } else {
      toast.error("Email not found ❌", { position: "top-center" });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
      <ToastContainer />

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
        Inventory Management System
      </h1>

      <div className="bg-white/70 backdrop-blur-md shadow-2xl rounded-xl w-full max-w-md p-8 border border-gray-200">
        {!showForgot ? (
          <>
            <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
              Login
            </h2>

            <input
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Password with show/hide */}
            <div className="relative mb-4">
              <input
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <AiOutlineEyeInvisible size={22} />
                ) : (
                  <AiOutlineEye size={22} />
                )}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm mb-4">
              <label className="flex items-center text-gray-600">
                <input type="checkbox" className="mr-2" /> Remember me
              </label>
              <button
                onClick={() => setShowForgot(true)}
                className="text-blue-500 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-200"
              onClick={handleLogin}
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              No account?{" "}
              <a href="/signup" className="text-blue-500 hover:underline">
                Signup
              </a>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
              Reset Password
            </h2>

            <input
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />

            <button
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition duration-200"
              onClick={handleForgotPassword}
            >
              Send Reset Link
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              <button
                onClick={() => setShowForgot(false)}
                className="text-blue-500 hover:underline"
              >
                Back to Login
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
