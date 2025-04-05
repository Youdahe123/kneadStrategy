import { useAuthSession } from '../hooks/useAuthSession';

export const TestJWT = () => {
  const { isVerifying, error, verifyOrSetup } = useAuthSession({
    autoVerify: false // Disable auto-verification for this component
  });

  const handleTestJWT = async () => {
    const success = await verifyOrSetup();
    if (success) {
      console.log('Account verified successfully');
    } else if (error) {
      console.error('An error occurred during authentication:', error.message);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        onClick={handleTestJWT}
        disabled={isVerifying}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {isVerifying ? 'Verifying...' : 'Test JWT'}
      </button>

      {error && (
        <p className="text-sm text-red-600">
          Error: {error.message}
        </p>
      )}
    </div>
  );
};

export default TestJWT; 