
export const Login = ({ onSwitchToSignup, handleLogin, errorMessage }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-11/12 max-w-sm">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Fin Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            required
          />
          {errorMessage && (
            <div className="text-red-500 text-sm text-center">
              {errorMessage}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Login
          </button>
        </form>
        <div className="mt-4 flex flex-col items-center space-y-2">
            <button
                onClick={onSwitchToSignup}
                className="w-full text-center text-blue-500 font-medium py-2 px-4 rounded-lg border border-blue-500 hover:bg-blue-50"
            >
                Sign Up
            </button>
            <button
                onClick={() => console.log('Forgot password clicked')}
                className="text-sm text-gray-500 hover:text-blue-500 transition-colors"
            >
                Forgot password?
            </button>
        </div>
      </div>
    </div>
  );
};
