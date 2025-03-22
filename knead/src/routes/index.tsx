import { lazy } from "react";
import { createBrowserRouter, Navigate, type RouteObject } from "react-router";

import DashboardLayout from "@/components/layouts/DashboardLayout";
import ProtectedRoute from "@/components/protected-route";
import SuspenseWrapper from "@/components/ui/suspense-wrapper";

const LoginForm = lazy(() => import("@/pages/auth/Login"));
const SignUpForm = lazy(() => import("@/pages/auth/SignUp"));
const Success = lazy(() => import("@/pages/auth/Success"));
const AccountCreationForm = lazy(() => import("@/pages/auth/AccountForm"));
const StrategyBuilder = lazy(
  () =>
    new Promise<typeof import("@/pages/dashboard/StrategyBuilder")>(
      (resolve) => {
        // 2 second delay
        setTimeout(() => {
          import("@/pages/dashboard/StrategyBuilder").then((module) =>
            resolve(module)
          );
        }, 2000);
      }
    )
);
const BacktestingModule = lazy(
  () =>
    new Promise<typeof import("@/pages/dashboard/BacktestingModule")>(
      (resolve) => {
        // 2 second delay
        setTimeout(() => {
          import("@/pages/dashboard/BacktestingModule").then((module) =>
            resolve(module)
          );
        }, 2000);
      }
    )
);
const PreBuiltStrategies = lazy(
  () =>
    new Promise<typeof import("@/pages/dashboard/PreBuiltStrategies")>(
      (resolve) => {
        // 2 second delay
        setTimeout(() => {
          import("@/pages/dashboard/PreBuiltStrategies").then((module) =>
            resolve(module)
          );
        }, 2000);
      }
    )
);
const CommunitySection = lazy(
  () =>
    new Promise<typeof import("@/pages/dashboard/CommunitySection")>(
      (resolve) => {
        // 2 second delay
        setTimeout(() => {
          import("@/pages/dashboard/CommunitySection").then((module) =>
            resolve(module)
          );
        }, 2000);
      }
    )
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
