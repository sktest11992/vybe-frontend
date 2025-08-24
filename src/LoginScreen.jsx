import React, { useState } from 'react';
import { Input, Button, Card, Divider, SocialButton } from './components';

const LoginScreen = ({ onSwitchToSignUp, onForgotPassword }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
  };

  const FacebookIcon = () => (
    <div className="w-5 h-5 bg-blue-800 rounded"></div>
  );

  const GoogleIcon = () => (
    <div className="w-5 h-5 bg-gray-200 rounded"></div>
  );

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center p-4 font-['Inter',sans-serif]">
      {/* Main Container */}
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl">
        {/* Outer Card with Shadow */}
        <Card shadow="2xl" padding="lg" rounded="2xl" className="bg-gray-100">
          
          {/* Logo and Brand Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-7 h-5 bg-blue-600 rounded-md mb-2">
              <div className="w-3 h-3 bg-white rounded-sm"></div>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
              Connected
            </h1>
          </div>

          {/* Inner Card */}
          <Card shadow="lg" padding="lg" rounded="2xl">
            
            {/* Welcome Section */}
            <div className="text-center mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                Welcome Back!
              </h2>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Log in to your account to continue sharing and<br />
                connecting.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Username Field */}
              <Input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Username"
                required
              />

              {/* Password Field */}
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                required
              />

              {/* Forgot Password Link */}
              {onForgotPassword && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={onForgotPassword}
                    className="text-sm text-blue-600 hover:text-blue-700 underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Login Button */}
              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
              >
                Log In
              </Button>
            </form>

            {/* Divider */}
            <Divider text="Or continue with" className="my-6" />

            {/* Social Login Buttons */}
            <div className="space-y-3">
              {/* Facebook Button */}
              <SocialButton
                icon={<FacebookIcon />}
                provider="facebook"
                variant="facebook"
              >
                Continue with Facebook
              </SocialButton>

              {/* Google Button */}
              <SocialButton
                icon={<GoogleIcon />}
                provider="google"
                variant="google"
              >
                Continue with Google
              </SocialButton>
            </div>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <span className="text-xs text-gray-900">
                Don't have an account?{' '}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                onClick={onSwitchToSignUp}
              >
                Create Account
              </Button>
            </div>
          </Card>
        </Card>
      </div>
    </div>
  );
};

export default LoginScreen;
