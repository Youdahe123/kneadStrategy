import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export const useAuth = () => {
  const {
    isAuthenticated,
    isLoading,
    user,
    loginWithRedirect,
    logout,
    getAccessTokenSilently,
    error
  } = useAuth0();
  const navigate = useNavigate();

  // Log initial mount and Auth0 state
  useEffect(() => {
    console.log('[Auth Hook] Initial mount with state:', {
      isAuthenticated,
      isLoading,
      hasUser: !!user,
      userEmail: user?.email,
      hasError: !!error
    });
  }, []);

  useEffect(() => {
    console.log('[Auth Hook] Auth state changed:', {
      isAuthenticated,
      isLoading,
      hasUser: !!user,
      userEmail: user?.email,
      hasError: !!error
    });
    if (!isLoading && !isAuthenticated) {
      console.log('[Auth Hook] Redirecting to login page');
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, isLoading, navigate, user, error]);

  const signIn = async () => {
    try {
      console.log('[Auth Hook] Initiating sign in...');
      await loginWithRedirect();
    } catch (err) {
      console.error('[Auth Hook] Error logging in:', err);
      throw err;
    }
  };

  const logOut = async () => {
    try {
      console.log('[Auth Hook] Initiating logout...');
      await logout({ logoutParams: { returnTo: window.location.origin } });
      navigate({ to: '/login' });
    } catch (err) {
      console.error('[Auth Hook] Error logging out:', err);
      throw err;
    }
  };

  const getToken = async () => {
    try {
      console.log('[Auth Hook] Getting access token...');
      return await getAccessTokenSilently();
    } catch (err) {
      console.error('[Auth Hook] Error getting token:', err);
      throw err;
    }
  };

  // Check or create user in database when authenticated
  useEffect(() => {
    const handleUserAuth = async () => {
      console.log('[Auth Hook] handleUserAuth triggered:', {
        isAuthenticated,
        isLoading,
        hasUser: !!user,
        userEmail: user?.email,
        hasError: !!error
      });
      
      if (!isAuthenticated) {
        console.log('[Auth Hook] Not authenticated, skipping API calls');
        return;
      }

      if (!user?.email) {
        console.log('[Auth Hook] No user email available, skipping API calls');
        return;
      }

      try {
        // Check if user exists or create new user
        const response = await fetch('http://localhost:3001/auth/check-or-create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: user.email }),
        });

        const data = await response.json();
        if (!data.success) {
          console.error('Failed to check/create user:', data.error);
          return;
        }

        console.log('Received alpaca_id from server:', data.alpacaId);

        // Get the token
        const token = await getAccessTokenSilently();
        
        // Store token and alpaca_id in Redis
        const storeResponse = await fetch('http://localhost:3001/auth/store-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            email: user.email, 
            token,
            alpacaId: data.alpacaId 
          }),
        });

        const storeData = await storeResponse.json();
        if (!storeData.success) {
          console.error('Failed to store user data');
        } else {
          console.log('User data stored successfully with TTL:', storeData.ttl);
        }
      } catch (error) {
        console.error('Error in handleUserAuth:', error);
      }
    };

    handleUserAuth();
  }, [isAuthenticated, user, getAccessTokenSilently, error]);

  return {
    currentUser: user,
    loading: isLoading,
    error,
    signIn,
    logOut,
    getToken,
    isAuthenticated
  };
};
