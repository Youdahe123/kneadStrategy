// src/App.tsx
import './App.css';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import LoginForm from './components/login';
import SignUpForm from './components/signup';
import Success from './components/success';
import AccountCreationForm from './components/AccountForm';
import TradingDashboard from './components/dashboard/TradingDashboard';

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
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/success" element={<Success />} />
        <Route path="/createAccount" element={<AccountCreationForm />} />
        <Route path="/dashboard" element = {<TradingDashboard/>} />
      </Routes>
    </Router>
  );
}

export default App;