import { lazy } from "react";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import ProtectedRoute from "@/components/protected-route";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import Trade from "@/pages/dashboard/Trade";

const LoginForm = lazy(() => import("@/pages/auth/Login"));
const SignUpForm = lazy(() => import("@/pages/auth/SignUp"));
const Success = lazy(() => import("@/pages/auth/Success"));
const AccountCreationForm = lazy(() => import("@/pages/auth/AccountForm"));
const StrategyBuilder = lazy(() => import("@/pages/dashboard/StrategyBuilder"));
const BacktestingModule = lazy(
  () => import("@/pages/dashboard/BacktestingModule")
);
const PreBuiltStrategies = lazy(
  () => import("@/pages/dashboard/PreBuiltStrategies")
);
const CommunitySection = lazy(
  () => import("@/pages/dashboard/CommunitySection")
);

const AccountSettings = lazy(() => import("@/pages/dashboard/AccountSettings"));
const ShareStrategies = lazy(() => import("@/pages/dashboard/ShareStrategies"));
const Billing = lazy(() => import("@/pages/dashboard/Billing"));

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: (
      <SuspenseWrapper>
        <LoginForm />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/signup",
    element: (
      <SuspenseWrapper>
        <SignUpForm />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/success",
    element: (
      <SuspenseWrapper>
        <Success />
      </SuspenseWrapper>
    ),
  },
  {
    path: "/createAccount",
    element: (
      <SuspenseWrapper>
        <AccountCreationForm />
      </SuspenseWrapper>
    ),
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
        element: (
          <SuspenseWrapper>
            <StrategyBuilder />
          </SuspenseWrapper>
        ),
      },
      {
        path: "trade",
        element: <Trade />,
      },
      {
        path: "backtesting",
        element: (
          <SuspenseWrapper>
            <BacktestingModule />
          </SuspenseWrapper>
        ),
      },
      {
        path: "pre-built",
        element: (
          <SuspenseWrapper>
            <PreBuiltStrategies />
          </SuspenseWrapper>
        ),
      },
      {
        path: "community",
        element: (
          <SuspenseWrapper>
            <CommunitySection />
          </SuspenseWrapper>
        ),
      },
      {
        path: "account",
        element: (
          <SuspenseWrapper>
            <AccountSettings />
          </SuspenseWrapper>
        ),
      },
      {
        path: "share",
        element: (
          <SuspenseWrapper>
            <ShareStrategies />
          </SuspenseWrapper>
        ),
      },
      {
        path: "billing",
        element: (
          <SuspenseWrapper>
            <Billing />
          </SuspenseWrapper>
        ),
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];

export const router = createBrowserRouter(routes);
