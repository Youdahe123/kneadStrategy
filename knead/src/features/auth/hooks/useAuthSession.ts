import { useAuth0 } from "@auth0/auth0-react";
import { useCallback, useEffect, useState, useRef } from "react";
import {
  AuthService,
  AuthServiceConfig,
} from "@/features/auth/services/authService";

export interface UseAuthSessionOptions extends Partial<AuthServiceConfig> {
  autoVerify?: boolean;
}

export interface AuthSessionState {
  isVerifying: boolean;
  error: Error | null;
  alpacaId: string | undefined;
}

export function useAuthSession(options: UseAuthSessionOptions = {}) {
  const { getAccessTokenSilently, getIdTokenClaims, isAuthenticated, user } =
    useAuth0();
  const [state, setState] = useState<AuthSessionState>({
    isVerifying: false,
    error: null,
    alpacaId: undefined,
  });

  // Use useRef to keep a stable reference to the service instance
  const authServiceRef = useRef<AuthService>(new AuthService(options));
  if (!authServiceRef.current) {
    authServiceRef.current = new AuthService(options);
  }
  const authService = authServiceRef.current;

  const verifyOrSetup = useCallback(async () => {
    if (!user?.email) {
      setState((prev) => ({
        ...prev,
        error: new Error("No user email found"),
      }));
      return false;
    }

    // Prevent concurrent verification attempts
    if (state.isVerifying) {
      return false;
    }

    setState((prev) => ({ ...prev, isVerifying: true, error: null }));

    try {
      // Get the Auth0 token
      const token = await getAccessTokenSilently();

      // Check if we already have an Alpaca ID mapped to this token
      const { success: hasAlpacaId, alpacaId } =
        await authService.fetchAlpacaId(token);

      if (hasAlpacaId && alpacaId) {
        setState((prev) => ({
          ...prev,
          isVerifying: false,
          alpacaId: alpacaId,
        }));
        return true;
      }

      // If no Alpaca ID is mapped, create a new mapping
      const { success } = await authService.remapTokenToAlpaca(
        token,
        user.email
      );
      if (!success) {
        throw new Error("Failed to setup account");
      }

      setState((prev) => ({
        ...prev,
        isVerifying: false,
        alpacaId: alpacaId,
      }));

      return true;
    } catch (error) {
      authService.clearToken();
      setState((prev) => ({
        ...prev,
        isVerifying: false,
        error: error as Error,
      }));
      return false;
    }
  }, [
    authService,
    getAccessTokenSilently,
    getIdTokenClaims,
    isAuthenticated,
    state.isVerifying,
    user,
  ]);

  // Expose service methods wrapped with state management
  const getToken = useCallback(async () => {
    try {
      return await authService.getToken(getAccessTokenSilently);
    } catch (error) {
      setState((prev) => ({ ...prev, error: error as Error }));
      throw error;
    }
  }, [authService, getAccessTokenSilently]);

  const fetchAlpacaId = useCallback(async () => {
    try {
      const token = await getToken();
      const result = await authService.fetchAlpacaId(token);
      if (result.success) {
        setState((prev) => ({ ...prev, alpacaId: result.alpacaId }));
      }
      return result;
    } catch (error) {
      setState((prev) => ({ ...prev, error: error as Error }));
      throw error;
    }
  }, [authService, getToken]);

  // Auto-verify on mount if enabled
  useEffect(() => {
    if (options.autoVerify && user) {
      verifyOrSetup().catch(console.error);
    }
  }, [options.autoVerify, user, verifyOrSetup]);

  return {
    ...state,
    getToken,
    fetchAlpacaId,
    verifyOrSetup,
    getCurrentAlpacaId: () => authService.getCurrentAlpacaId(),
  };
}
