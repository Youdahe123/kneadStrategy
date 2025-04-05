import { useAuth0 } from '@auth0/auth0-react';

export const TestJWT = () => {
  const { isAuthenticated, getAccessTokenSilently, getIdTokenClaims } = useAuth0();

  const fetchAlpacaId = async (token: string) => {
    try {
      const response = await fetch('http://localhost:3001/auth/alpaca-id', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      return { response, data };
    } catch (error) {
      console.error('Authentication error occurred');
      throw new Error('Failed to authenticate');
    }
  };

  const remapTokenToAlpaca = async (token: string) => {
    try {
      // Get ID token claims for email
      const claims = await getIdTokenClaims();
      
      if (!claims?.email) {
        throw new Error('Unable to verify identity');
      }

      // Check/create user with email from ID token
      const userResponse = await fetch('http://localhost:3001/auth/check-or-create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: claims.email }),
      });

      const userData = await userResponse.json();
      if (!userData.success) {
        throw new Error('Account verification failed');
      }

      // Store new token mapping
      const storeResponse = await fetch('http://localhost:3001/auth/store-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          token,
          alpacaId: userData.alpacaId 
        }),
      });

      const storeData = await storeResponse.json();
      if (!storeData.success) {
        throw new Error('Session setup failed');
      }

      return userData.alpacaId;
    } catch (error) {
      console.error('Account setup error occurred');
      throw new Error('Failed to setup account');
    }
  };

  const handleTestJWT = async () => {
    if (!isAuthenticated) {
      console.log('Please sign in to continue');
      return;
    }

    try {
      const token = await getAccessTokenSilently();
      
      // First attempt to get alpaca ID using access token
      let { response, data } = await fetchAlpacaId(token);
      
      // If token mapping not found or invalid, create new mapping
      if (response.status === 404 || response.status === 401) {
        await remapTokenToAlpaca(token);
        
        // Retry the alpaca ID fetch once
        ({ response, data } = await fetchAlpacaId(token));
        
        if (!response.ok) {
          throw new Error('Account verification failed');
        }
      }

      if (response.ok) {
        console.log('Account verified successfully');
      } else {
        throw new Error('Account verification failed');
      }
    } catch (error) {
      console.error('An error occurred during authentication');
    }
  };

  return (
    <button
      onClick={handleTestJWT}
      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
    >
      Test JWT
    </button>
  );
};

export default TestJWT; 