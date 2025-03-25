import { lazy } from "react";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import ProtectedRoute from "@/components/protected-route";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";
import Trade from "@/components/platform/Trade";

const LoginForm = lazy(() => import("@/components/auth/Login"));
const SignUpForm = lazy(() => import("@/components/auth/SignUp"));
const Success = lazy(() => import("@/components/auth/Success"));
const AccountCreationForm = lazy(() => import("@/components/auth/AccountForm"));
const StrategyBuilder = lazy(() => import("@/components/platform/StrategyBuilder"));
const BacktestingModule = lazy(
  () => import("@/components/platform/BacktestingModule")
);
const PreBuiltStrategies = lazy(
  () => import("@/components/platform/PreBuiltStrategies")
);
const CommunitySection = lazy(() => import("@/components/social/CommunitySection"));

const AccountSettings = lazy(() => import("@/components/account/AccountSettings"));
const ShareStrategies = lazy(() => import("@/components/social/ShareStrategies"));
const Billing = lazy(() => import("@/components/account/Billing"));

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
