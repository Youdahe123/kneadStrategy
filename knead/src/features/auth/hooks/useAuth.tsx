import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/services/firebase";
import { authService } from "../services/authService";
import { AuthContextType, FirebaseAuthError } from "../types/AuthTypes";

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  error: null,
  signUp: async () => {},
  signIn: async () => {},
  logOut: async () => {},
  updateUserProfile: async () => {},
  refreshUser: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Sign up function
  const signUp = async (email: string, password: string, username: string) => {
    setError(null);
    try {
      const user = await authService.signUp(email, password, username);
      setCurrentUser(user);
    } catch (err) {
      const firebaseError = err as FirebaseAuthError;
      setError(firebaseError.message);
      throw firebaseError;
    }
  };

  // Sign in function
  const signIn = async (email: string, password: string) => {
    setError(null);
    try {
      await authService.signIn(email, password);
    } catch (err) {
      const firebaseError = err as FirebaseAuthError;
      setError(firebaseError.message);
      throw firebaseError;
    }
  };

  // Log out function
  const logOut = async () => {
    setError(null);
    try {
      await authService.signOut();
    } catch (err) {
      const firebaseError = err as FirebaseAuthError;
      setError(firebaseError.message);
      throw firebaseError;
    }
  };

  // Update user profile
  const updateUserProfile = async (displayName?: string, photoURL?: string) => {
    setError(null);
    try {
      if (!currentUser) {
        throw new Error("No user is currently signed in");
      }

      await authService.updateProfile(currentUser, {
        ...(displayName && { displayName }),
        ...(photoURL && { photoURL }),
      });

      setCurrentUser({ ...currentUser });
    } catch (err) {
      const firebaseError = err as FirebaseAuthError;
      setError(firebaseError.message);
      throw firebaseError;
    }
  };

  const refreshUser = () => {
    if (auth.currentUser) {
      setCurrentUser({ ...auth.currentUser });
    }
  };

  const value = {
    currentUser,
    loading,
    error,
    signUp,
    signIn,
    logOut,
    updateUserProfile,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
