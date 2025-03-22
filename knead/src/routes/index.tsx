import { createBrowserRouter, Navigate, type RouteObject } from "react-router";

// Auth Pages
import LoginForm from "@/pages/auth/Login";
import SignUpForm from "@/pages/auth/SignUp";
import Success from "@/pages/auth/Success";
import AccountCreationForm from "@/pages/auth/AccountForm";

// Dashboard Layout and Components
import DashboardLayout from "@/components/layouts/DashboardLayout";
import StrategyBuilder from "@/pages/dashboard/StrategyBuilder";
import BacktestingModule from "@/pages/dashboard/BacktestingModule";
import PreBuiltStrategies from "@/pages/dashboard/PreBuiltStrategies";
import CommunitySection from "@/pages/dashboard/CommunitySection";
import AccountSettings from "@/pages/dashboard/AccountSettings";
import ShareStrategies from "@/pages/dashboard/ShareStrategies";
import Billing from "@/pages/dashboard/Billing";

// Auth Protection Component
import ProtectedRoute from "@/components/protected-route";

// Routes Configuration
const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/signup" replace />,
  },
  {
    path: "/login",
    element: <LoginForm />,
  },
  {
    path: "/signup",
    element: <SignUpForm />,
  },
  {
    path: "/success",
    element: <Success />,
  },
  {
    path: "/createAccount",
    element: <AccountCreationForm />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard/strategy-builder" replace />,
      },
      {
        path: "strategy-builder",
        element: <StrategyBuilder />,
      },
      {
        path: "backtesting",
        element: <BacktestingModule />,
      },
      {
        path: "pre-built",
        element: <PreBuiltStrategies />,
      },
      {
        path: "community",
        element: <CommunitySection />,
      },
      {
        path: "account",
        element: <AccountSettings />,
      },
      {
        path: "share",
        element: <ShareStrategies />,
      },
      {
        path: "billing",
        element: <Billing />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

export const router = createBrowserRouter(routes);
