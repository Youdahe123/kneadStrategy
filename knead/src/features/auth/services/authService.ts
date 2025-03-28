import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import { auth } from "@/services/firebase";
import { FirebaseAuthError, UserProfile } from "../types/AuthTypes";

export const authService = {
  // Create a new user
  signUp: async (
    email: string,
    password: string,
    username: string
  ): Promise<User> => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update user profile with username
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: username,
        });
      }

      return userCredential.user;
    } catch (err) {
      throw err as FirebaseAuthError;
    }
  },

  // Sign in a user
  signIn: async (email: string, password: string): Promise<User> => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      return userCredential.user;
    } catch (err) {
      throw err as FirebaseAuthError;
    }
  },

  // Sign out a user
  signOut: async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (err) {
      throw err as FirebaseAuthError;
    }
  },

  // Update user profile
  updateProfile: async (user: User, profile: UserProfile): Promise<void> => {
    try {
      await updateProfile(user, profile);
    } catch (err) {
      throw err as FirebaseAuthError;
    }
  },
};
