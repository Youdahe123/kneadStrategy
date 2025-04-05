export { default as LoginForm } from "./components/LoginForm";
export { default as SignUpForm } from "./components/SignUpForm";
export { default as TOTPEnrollment } from "./components/TOTPEnrollment";
export { default as ProtectedRoute } from "./components/ProtectedRoute";
export { default as Legal } from "./components/legal/Terms";
export { default as PrivacyPolicy } from "./components/legal/PrivacyPolicy";
export { default as ForgotPassword } from "./components/ForgotPassword";

export { useAuth, AuthProvider } from "./hooks/useAuth";

export type {
  FirebaseAuthError,
  AuthCredentials,
  SignUpCredentials,
  UserProfile,
  AuthContextType,
  AccountFormData,
} from "./types/AuthTypes";

export { authService } from "./services/authService";
