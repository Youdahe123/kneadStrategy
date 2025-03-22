import "./App.css";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import LoginForm from "./components/Login";
import SignUpForm from "./components/SignUp";
import Success from "./components/Success";
import AccountCreationForm from "./components/AccountForm";
import TradingDashboard from "./components/dashboard/TradingDashboard";
import { ThemeProvider } from "./components/theme-provider";

const Home = () => {
  const navigate = useNavigate();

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
