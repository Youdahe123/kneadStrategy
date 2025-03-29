import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';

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

  const alreadyCalled = useRef(false); 

  useEffect(() => {
    console.log('Auth state changed:', { isAuthenticated, isLoading, user });
    if (!isLoading && !isAuthenticated) {
      console.log('Redirecting to login page');
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, isLoading, navigate]);

  const signIn = async () => {
    try {
      console.log('Initiating sign in...');
      await loginWithRedirect();
    } catch (err) {
      console.error('Error logging in:', err);
      throw err;
    }
  };

  const logOut = async () => {
    try {
      console.log('Initiating logout...');
      await logout({ logoutParams: { returnTo: window.location.origin } });
      navigate({ to: '/login' });
    } catch (err) {
      console.error('Error logging out:', err);
      throw err;
    }
  };

  const getToken = async () => {
    try {
      console.log('Getting access token...');
      return await getAccessTokenSilently();
    } catch (err) {
      console.error('Error getting token:', err);
      throw err;
    }
  };

  useEffect(() => {
    const handleUserAuth = async () => {
      if (alreadyCalled.current) {
        console.log('Skipping duplicate /auth/check-or-create call');
        return;
      }

      if (isAuthenticated && user?.email) {
        try {
          alreadyCalled.current = true; 
          console.log('Making API request to check/create user...');
          const response = await fetch('http://localhost:3001/auth/check-or-create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email })
          });

          if (!response.ok) {
            throw new Error(`Failed to check/create user: ${response.status} ${response.statusText}`);
          }

          const data = await response.json();
          console.log('API response:', data);
        } catch (err) {
          console.error('Error handling user in database:', err);
        }
      }
    };

    handleUserAuth();
  }, [isAuthenticated, user]);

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
