import { FcGoogle } from "react-icons/fc";
import { FaRocket, FaShieldAlt, FaChartLine } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { Link } from "react-router-dom";

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { username, email, password } = formData;
    if (!username || !email || !password) {
      setError("Please fill out all fields");
      return false;
    }
    setError("");
    return true;
  };

  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   if (!validateForm()) return;
  //   try {
  //     const response = await axios.post('http://localhost:5100/api/signup', formData);
  //     console.log(response.data);
  //     setSuccess(true);
  //     setTimeout(() => {
  //       navigate('/login');
  //     }, 1000);
  //   } catch (error) {
  //     console.error('Error signing up:', error);
  //     setError('An error occurred. Please try again later.');
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      console.log("User signed up:", userCredential.user);
      setSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      console.error("Error signing up:", error);
      setError("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="flex w-screen min-h-screen bg-white overflow-x-hidden md:flex-row flex-col">
      <div className="flex flex-1 justify-center items-center p-8">
        <div className="w-full max-w-[400px] p-8 bg-white rounded-lg shadow-md">
          {success && (
            <div className="text-green-600 text-center mb-4">
              Account created successfully. Redirecting to login...
            </div>
          )}
          {error && (
            <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>
          )}
          <form onSubmit={handleSubmit}>
            <div
              style={{
                textAlign: "center",
                marginBottom: "2rem",
                padding: "0 1rem",
              }}
            >
              <img
                src="/assets/kneadlogo.jpeg"
                alt="Company Logo"
                style={{
                  maxWidth: "150px",
                  height: "auto",
                  borderRadius: "50%",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                }}
              />
            </div>

            <h2 className="text-center mb-4 text-gray-800">Sign up Knead</h2>
            <p className="text-center mb-8 text-gray-600">
              We just need a few details to get you started.
            </p>

            <div className="mb-6">
              <label className="block mb-2 text-gray-600 text-sm">
                Username
              </label>
              <input
                className="w-full py-3 px-3 border border-gray-300 rounded-md text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                type="text"
                name="username"
                placeholder="Oppenheimer"
                onChange={handleChange}
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-gray-600 text-sm">Email</label>
              <input
                className="w-full py-3 px-3 border border-gray-300 rounded-md text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                type="email"
                name="email"
                placeholder="build@nukes.com"
                onChange={handleChange}
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-gray-600 text-sm">
                Password
              </label>
              <input
                className="w-full py-3 px-3 border border-gray-300 rounded-md text-base focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
              />
            </div>

            <button
              className="w-full py-4 px-4 bg-indigo-500 text-white border-none rounded-md text-base cursor-pointer mb-4 ml-2.5 transition-colors hover:bg-indigo-600"
              type="submit"
            >
              Sign up
            </button>
            <div style={{ textAlign: "center", marginTop: ".1rem" }}>
              <Link
                to="/login"
                style={{ color: "#646cff", textDecoration: "none" }}
              >
                Already have an account? Login
              </Link>
            </div>
          </form>

          <div className="flex items-center my-6 text-gray-600 before:content-[''] before:flex-1 before:border-b before:border-gray-300 before:mr-2 after:content-[''] after:flex-1 after:border-b after:border-gray-300 after:ml-2">
            Or
          </div>

          <button className="w-full py-4 px-4 bg-white text-gray-800 border border-gray-300 rounded-md text-base cursor-pointer mb-4 ml-2.5 transition-colors hover:bg-gray-50 flex items-center justify-center gap-2">
            <FcGoogle style={{ fontSize: "1.2rem" }} />
            Continue with Google
          </button>

          <p className="text-center text-gray-600 text-xs mt-6">
            By signing up you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center p-8 bg-gray-50 border-l border-gray-200 md:block">
        <div className="flex flex-col gap-10 max-w-[500px] mx-auto">
          <h2
            style={{
              fontSize: "2rem",
              marginBottom: "3rem",
              color: "#333",
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            Transform Trades with Knead
          </h2>

          <div className="flex gap-6 items-start p-6 bg-white rounded-lg shadow-sm transition-transform hover:translate-y-[-2px]">
            <div className="text-[1.8rem] text-indigo-500 p-4 bg-indigo-50 rounded-lg flex-shrink-0">
              <FaRocket />
            </div>

            <div className="feature-text">
              <h3 className="text-gray-800 m-0 mb-2 text-xl font-medium">
                Automate Your Trading Strategy
              </h3>
              <p className="text-gray-600 m-0 leading-normal text-[0.95rem]">
                Get started in minutes with our intuitive platform and pre-built
                templates.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start p-6 bg-white rounded-lg shadow-sm transition-transform hover:translate-y-[-2px]">
            <div className="text-[1.8rem] text-indigo-500 p-4 bg-indigo-50 rounded-lg flex-shrink-0">
              <FaShieldAlt />
            </div>

            <div className="feature-text">
              <h3 className="text-gray-800 m-0 mb-2 text-xl font-medium">
                Bank-Level Security
              </h3>
              <p className="text-gray-600 m-0 leading-normal text-[0.95rem]">
                Your data is protected with AES-256 encryption and 2FA support.{" "}
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start p-6 bg-white rounded-lg shadow-sm transition-transform hover:translate-y-[-2px]">
            <div className="text-[1.8rem] text-indigo-500 p-4 bg-indigo-50 rounded-lg flex-shrink-0">
              <FaChartLine />
            </div>

            <div className="feature-text">
              <h3 className="text-gray-800 m-0 mb-2 text-xl font-medium">
                Smart Insights
              </h3>
              <p className="text-gray-600 m-0 leading-normal text-[0.95rem]">
                Real-time analytics and custom reports to optimize your
                workflow.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
