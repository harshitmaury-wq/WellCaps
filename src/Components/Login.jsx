import React, { useState } from 'react';
import { LogIn, User, Lock, Activity } from 'lucide-react';

// Custom colors based on the image analysis
const HIGHLIGHT_COLOR = '#40e0d0'; // Muted Teal/Cyan for highlights

// Simplified SVG to represent the complex isometric illustration style
const Illustration = () => (
  <svg className="w-full h-auto max-w-sm mx-auto text-gray-400" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="scale(0.8) translate(50, 30)">
      {/* Main Screen/Monitor Shape (Isometric Style) */}
      <rect x="150" y="100" width="150" height="100" rx="8" fill="#1f2937" stroke="#374151" strokeWidth="6" />
      <path d="M150 100 L120 70 L270 70 L300 100 L150 100" fill="#374151" />
      <path d="M300 100 L330 70 L270 70 L270 200 L300 100" fill="#1f2937" />

      {/* Clock/Schedule Icon in the center - Updated fill color */}
      <circle cx="225" cy="150" r="30" fill={HIGHLIGHT_COLOR} />
      <path d="M225 150 L225 125 L245 150 L225 150" stroke="#f9fafb" strokeWidth="4" />
      <circle cx="225" cy="150" r="4" fill="#f9fafb" />

      {/* Small surrounding objects (Data flow/health metrics) */}
      <rect x="50" y="50" width="50" height="20" rx="4" fill="#374151" />
      <rect x="350" y="150" width="30" height="15" rx="3" fill="#374151" />
      <rect x="80" y="250" width="40" height="15" rx="3" fill="#374151" />

      {/* Connecting Dots and Lines */}
      {[...Array(15)].map((_, i) => (
        <circle key={i} cx={Math.random() * 400 + 50} cy={Math.random() * 250 + 50} r={Math.random() * 2 + 1} fill="#4b5563" />
      ))}
      <path d="M100 60 C180 10 350 120 380 160" stroke="#374151" strokeWidth="2" strokeDasharray="5 5" />
    </g>
  </svg>
);

// Renamed the component to 'Login'
const Login = ({ onSwitchToDashboard }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage('Login attempt initiated...');
    setIsLoggingIn(true);
    
    // Simulate API call delay
    setTimeout(() => {
      if (username && password) {
        setMessage('Successfully logged in! Redirecting...');
      } else {
        setMessage('Please enter both your name and password.');
      }
      setIsLoggingIn(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-8 font-inter">
      <div className="w-full max-w-6xl h-auto md:h-[600px] flex shadow-2xl rounded-xl overflow-hidden">
        
        {/* Left Side: Illustration and Marketing Copy */}
        <div className="hidden md:flex flex-col items-center justify-center p-12 lg:p-20 w-1/2 bg-gray-950 text-white">
          <div className="w-full">
            <Illustration />
          </div>
          
          <h1 className="mt-12 text-3xl lg:text-4xl font-extrabold tracking-tight text-center">
            WellCaps: Your <span className="text-emerald-400">health</span>, our mission.
          </h1>
          <p className="mt-4 text-gray-400 text-lg text-center">
            Manage your health effortlessly.
          </p>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 bg-gray-800 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
          
          {/* Top Header */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white text-right">WellCaps</h2>
            {/* <p className="text-sm text-gray-400 text-right">Health</p> */}
          </div>

          {/* Login Form Content */}
          <div className="grow flex flex-col justify-center">
            <h1 className="text-3xl font-bold text-white mb-8">Log in</h1>
            
            <form onSubmit={handleLogin} className="space-y-6">
              
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <input
                    type="text"
                    id="name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-gray-700 text-white placeholder-gray-400 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 border-none transition duration-150"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-12 pr-4 py-3 bg-gray-700 text-white placeholder-gray-400 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 border-none transition duration-150"
                  />
                </div>
              </div>

              {/* Message Box for feedback */}
              {message && (
                <p className={`text-sm py-2 ${message.includes('success') ? 'text-green-400' : 'text-yellow-400'}`}>
                  {message}
                </p>
              )}
              
              {/* Log In Button */}
              <button
                
                onClick={onSwitchToDashboard}
                
                
                className="w-full flex items-center justify-center px-4 py-3 bg-gray-900 text-white font-semibold rounded-lg shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-600 transition duration-150 ease-in-out disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <Activity className="animate-spin h-5 w-5 mr-3" />
                ) : (
                  <LogIn className="h-5 w-5 mr-3" />
                )}
                {isLoggingIn ? 'Logging In...' : 'Log In'}
              </button>
            </form>

            {/* Forgot Password Link */}
            <div className="mt-6 text-center">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition duration-150">
                Forgot your password?
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;