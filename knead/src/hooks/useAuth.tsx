import { useAuth0 } from '@auth0/auth0-react';
import { jwtDecode } from 'jwt-decode';
import { useEffect } from 'react';

export const useAuth = () => {
  const { isAuthenticated, isLoading, getAccessTokenSilently, error } = useAuth0();

  // Check or create user in database when authenticated
  useEffect(() => {
    const handleUserAuth = async () => {
      console.log('[Auth Hook] handleUserAuth triggered:', {
        isAuthenticated,
        isLoading,
        hasError: !!error
      });
      
      if (!isAuthenticated) {
        console.log('[Auth Hook] Not authenticated, skipping API calls');
        return;
      }

      try {
        // Get the token first
        const token = await getAccessTokenSilently();
        
        // Decode token to get email
        const decodedToken = jwtDecode(token) as { email?: string };
        if (!decodedToken?.email) {
          console.error('[Auth Hook] No email found in JWT token');
          return;
        }

        // Check if user exists or create new user using email from JWT
        const response = await fetch('http://localhost:3001/auth/check-or-create', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: decodedToken.email }),
        });

        const data = await response.json();
        if (!data.success) {
          console.error('Failed to check/create user:', data.error);
          return;
        }

        console.log('Received alpaca_id from server:', data.alpacaId);
        
        // Store token mapping in Redis
        const storeResponse = await fetch('http://localhost:3001/auth/store-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ 
            token,
            alpacaId: data.alpacaId 
          }),
        });

        const storeData = await storeResponse.json();
        if (!storeData.success) {
          console.error('Failed to store token mapping');
        } else {
          console.log('Token mapping stored successfully');
        }
      } catch (error) {
        console.error('Error in handleUserAuth:', error);
      }
    };

    handleUserAuth();
  }, [isAuthenticated, getAccessTokenSilently, error]);
}; 