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

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, isLoading, navigate]);

  const signIn = async () => {
    try {
      await loginWithRedirect();
    } catch (err) {
      console.error('Error logging in:', err);
      throw err;
    }
  };

  const logOut = async () => {
    try {
      await logout({ logoutParams: { returnTo: window.location.origin } });
      navigate({ to: '/login' });
    } catch (err) {
      console.error('Error logging out:', err);
      throw err;
    }
  };

  const getToken = async () => {
    try {
      return await getAccessTokenSilently();
    } catch (err) {
      console.error('Error getting token:', err);
      throw err;
    }
  };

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