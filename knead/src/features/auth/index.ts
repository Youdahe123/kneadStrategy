export { default as LoginForm } from "./components/LoginForm";
export { default as SignUpForm } from "./components/SignUpForm";
export { default as TOTPEnrollment } from "./components/TOTPEnrollment";
export { default as AccountForm } from "./components/AccountForm";
export { default as ProtectedRoute } from "./components/ProtectedRoute";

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
