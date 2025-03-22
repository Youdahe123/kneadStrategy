import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginForm from "@/pages/auth/Login";
import SignUpForm from "@/pages/auth/SignUp";
import Success from "@/pages/auth/Success";
import AccountCreationForm from "@/pages/auth/AccountForm";
import TradingDashboard from "@/pages/dashboard/TradingDashboard";
import { ThemeProvider } from "./components/theme-provider";

const Home = () => {
  return (
    <div>
      <SignUpForm />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignUpForm />} />
          <Route path="/success" element={<Success />} />
          <Route path="/createAccount" element={<AccountCreationForm />} />
          <Route path="/dashboard" element={<TradingDashboard />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
