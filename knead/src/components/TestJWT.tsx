import { useAuth0 } from '@auth0/auth0-react';

export const TestJWT = () => {
  const { user, isAuthenticated } = useAuth0();

  const handleTestJWT = async () => {
    if (!isAuthenticated || !user?.email) {
      console.log('User not authenticated');
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3001/auth/token/${encodeURIComponent(user.email)}`
      );

      if (response.ok) {
        await response.json();
        console.log('Response status:', response.status);
        console.log('User data retrieved successfully');
      } else {
        console.error('Failed to fetch user data:', response.status);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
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