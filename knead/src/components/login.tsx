import { FcGoogle } from "react-icons/fc";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

// LoginForm component
const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      console.log("User logged in:", userCredential.user);
      setError("");
      navigate("/success");
    } catch (error) {
      console.error("Error logging in:", error);
      setError("Invalid credentials");
    }
  };

  return (
    <div className="flex w-screen min-h-screen bg-white md:flex-row flex-col">
      <div className="flex flex-1 justify-center items-center p-8">
        <div className="w-full max-w-[400px] p-8 bg-white rounded-lg shadow-md">
          <h2 className="text-center mb-4 text-gray-800">Login</h2>
          {error && (
            <div
              style={{
                color: "red",
                textAlign: "center",
                marginBottom: "1rem",
              }}
            >
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block mb-2 text-gray-600 text-sm">Email</label>
              <input
                className="w-full p-3 border border-gray-300 rounded-md text-base focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                type="email"
                name="email"
                onChange={handleChange}
              />
            </div>
            <div className="mb-6">
              <label className="block mb-2 text-gray-600 text-sm">
                Password
              </label>
              <input
                className="w-full p-3 border border-gray-300 rounded-md text-base focus:outline-hidden focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                type="password"
                name="password"
                onChange={handleChange}
              />
            </div>
            <button
              className="w-full py-4 px-4 bg-indigo-500 text-white border-none rounded-md text-base cursor-pointer mb-4 ml-2.5 transition-colors hover:bg-indigo-600"
              type="submit"
            >
              Login
            </button>
          </form>
          <div className="flex items-center my-6 text-gray-600 before:content-[''] before:flex-1 before:border-b before:border-gray-300 before:mr-2 after:content-[''] after:flex-1 after:border-b after:border-gray-300 after:ml-2">
            Or
          </div>
          <button className="w-full py-4 px-4 bg-white text-gray-800 border border-gray-300 rounded-md text-base cursor-pointer mb-4 ml-2.5 transition-colors hover:bg-gray-50 flex items-center justify-center gap-2">
            <FcGoogle style={{ fontSize: "1.2rem" }} />
            Continue with Google
          </button>
          <div className="text-center mt-4">
            <a href="/forgot-password">Forgot Password?</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
