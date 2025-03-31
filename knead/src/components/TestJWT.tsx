import { useAuth0 } from '@auth0/auth0-react';

export const TestJWT = () => {
  const { user } = useAuth0();

  const handleTestJWT = async () => {
    if (!user?.email) {
      console.log('No user email available');
      return;
    }

    try {
      console.log('Fetching JWT for email:', user.email);
      const response = await fetch(`http://localhost:3001/auth/token/${encodeURIComponent(user.email)}`);
      
      console.log('Response status:', response.status);
      const data = await response.json();
      
      if (response.ok) {
        console.log('Retrieved JWT:', data.token);
      } else {
        console.error('Failed to retrieve JWT:', data.error);
      }
    } catch (error) {
      console.error('Error testing JWT:', error);
    }
  };

  return (
    <button
      onClick={handleTestJWT}
      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      Test JWT
    </button>
  );
}; 