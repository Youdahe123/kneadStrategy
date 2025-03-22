import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/firebaseConfig";
import { FirebaseAuthError } from "@/types/firebase";

// Define the shape of our auth context
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  error: string | null;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  updateUserProfile: (displayName?: string, photoURL?: string) => Promise<void>;
}

// Create the auth context with default values
const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  loading: true,
  error: null,
  signUp: async () => {},
  signIn: async () => {},
  logOut: async () => {},
  updateUserProfile: async () => {},
});

// Create a provider component to wrap the app with
export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Set up the auth state listener when the component mounts
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // Clean up subscription when the component unmounts
    return unsubscribe;
  }, []);

  // Sign up function
  const signUp = async (email: string, password: string, username: string) => {
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update the user profile with the username
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: username,
        });

        // Force refresh the user object to get the updated profile
        setCurrentUser({ ...userCredential.user });
      }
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
      await signInWithEmailAndPassword(auth, email, password);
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
      await signOut(auth);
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

      await updateProfile(currentUser, {
        ...(displayName && { displayName }),
        ...(photoURL && { photoURL }),
      });

      // Force refresh the user object
      setCurrentUser({ ...currentUser });
    } catch (err) {
      const firebaseError = err as FirebaseAuthError;
      setError(firebaseError.message);
      throw firebaseError;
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
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to use the auth context
export function useAuth() {
  return useContext(AuthContext);
}
