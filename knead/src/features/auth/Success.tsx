const Success = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="text-center bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-gray-800 mb-4">Success!</h1>
        <img
          src="/assets/cover.jpeg"
          alt="Success Image"
          style={{
            maxWidth: "100%",
            height: "auto",
            display: "block",
            margin: "0 auto",
            marginBottom: "1rem",
          }}
        />
        <p className="text-gray-600 text-base">
          You have successfully logged in.
        </p>
      </div>
    </div>
  );
};

export default Success;
