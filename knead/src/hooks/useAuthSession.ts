import { useAuth0 } from '@auth0/auth0-react';
import { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { AuthService, AuthServiceConfig } from '../services/AuthService';

export interface UseAuthSessionOptions extends Partial<AuthServiceConfig> {
  autoVerify?: boolean;
}

export interface AuthSessionState {
  isVerifying: boolean;
  error: Error | null;
  alpacaId: string | undefined;
}

export function useAuthSession(options: UseAuthSessionOptions = {}) {
  const { getAccessTokenSilently, getIdTokenClaims, isAuthenticated } = useAuth0();
  const [state, setState] = useState<AuthSessionState>({
    isVerifying: false,
    error: null,
    alpacaId: undefined
  });

  // Use useRef to keep a stable reference to the service instance
  const authServiceRef = useRef<AuthService>();
  if (!authServiceRef.current) {
    authServiceRef.current = new AuthService(options);
  }
  const authService = authServiceRef.current;

  const verifyOrSetup = useCallback(async () => {
    if (!isAuthenticated) {
      setState(prev => ({ ...prev, error: new Error('Not authenticated') }));
      return false;
    }

    // Prevent concurrent verification attempts
    if (state.isVerifying) {
      return false;
    }

    setState(prev => ({ ...prev, isVerifying: true, error: null }));

    try {
      // Get fresh token
      const token = await authService.getToken(getAccessTokenSilently);
      
      // Try to fetch alpaca ID
      let result = await authService.fetchAlpacaId(token);
      
      // If not found or unauthorized, try remapping
      if (!result.success) {
        const claims = await getIdTokenClaims();
        if (!claims?.email) {
          throw new Error('Unable to verify identity');
        }

        result = await authService.remapTokenToAlpaca(token, claims.email);
        if (!result.success) {
          throw new Error('Failed to setup account');
        }
      }

      setState(prev => ({
        ...prev,
        isVerifying: false,
        alpacaId: result.alpacaId
      }));

      return true;
    } catch (error) {
      authService.clearToken();
      setState(prev => ({
        ...prev,
        isVerifying: false,
        error: error as Error
      }));
      return false;
    }
  }, [authService, getAccessTokenSilently, getIdTokenClaims, isAuthenticated, state.isVerifying]);

  // Expose service methods wrapped with state management
  const getToken = useCallback(async () => {
    try {
      return await authService.getToken(getAccessTokenSilently);
    } catch (error) {
      setState(prev => ({ ...prev, error: error as Error }));
      throw error;
    }
  }, [authService, getAccessTokenSilently]);

  const fetchAlpacaId = useCallback(async () => {
    try {
      const token = await getToken();
      const result = await authService.fetchAlpacaId(token);
      if (result.success) {
        setState(prev => ({ ...prev, alpacaId: result.alpacaId }));
      }
      return result;
    } catch (error) {
      setState(prev => ({ ...prev, error: error as Error }));
      throw error;
    }
  }, [authService, getToken]);

  // Auto-verify on mount if enabled and authenticated
  useEffect(() => {
    if (options.autoVerify && isAuthenticated && !state.alpacaId && !state.error) {
      verifyOrSetup().catch(console.error);
    }
  }, [isAuthenticated, options.autoVerify, state.alpacaId, state.error, verifyOrSetup]);

  return {
    ...state,
    getToken,
    fetchAlpacaId,
    verifyOrSetup,
    getCurrentAlpacaId: () => authService.getCurrentAlpacaId()
  };
} 