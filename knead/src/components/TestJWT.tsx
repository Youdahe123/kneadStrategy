import { useAuth0 } from '@auth0/auth0-react';



export const TestJWT = () => {
  const { user, isAuthenticated, getAccessTokenSilently } = useAuth0();

  const fetchAlpacaId = async (token: string) => {
    const response = await fetch('http://localhost:3001/auth/alpaca-id', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return { response, data: await response.json() };
  };

  const remapTokenToAlpaca = async (token: string, email: string) => {
    // Delete old token mapping first
    try {
      await fetch('http://localhost:3001/auth/remove-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });
      console.log('Old token mapping removed');
    } catch (error) {
      console.warn('Failed to remove old token mapping:', error);
      // Continue with remapping even if deletion fails
    }

    // First check/create user
    const userResponse = await fetch('http://localhost:3001/auth/check-or-create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const userData = await userResponse.json();
    if (!userData.success) {
      throw new Error(`Failed to verify user: ${userData.error}`);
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
      throw new Error(`Failed to store token mapping: ${storeData.error}`);
    }

    return userData.alpacaId;
  };

  const handleTestJWT = async () => {
    if (!isAuthenticated || !user?.email) {
      console.log('User not authenticated');
      return;
    }

    try {
      console.log('Getting access token...');
      const token = await getAccessTokenSilently();
      console.log('Token received, fetching alpaca ID...');
      
      // First attempt to get alpaca ID
      let { response, data } = await fetchAlpacaId(token);
      
      // If token mapping not found, remap and retry
      if (response.status === 404) {
        console.log('Token mapping not found, remapping...');
        await remapTokenToAlpaca(token, user.email);
        console.log('Remapping successful, retrying alpaca ID fetch...');
        
        // Retry the alpaca ID fetch
        ({ response, data } = await fetchAlpacaId(token));
      }

      if (response.ok) {
        console.log('Alpaca ID retrieved successfully:', data.alpacaId);
      } else {
        console.error('Failed to fetch alpaca ID:', {
          status: response.status,
          error: data.error
        });
      }
    } catch (error) {
      console.error('Error in handleTestJWT:', error);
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