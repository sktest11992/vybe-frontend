import React, { useState } from 'react';
import { Input, Button, Card } from './components';

const SignUpScreen = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: 'best_wizard421',
    email: 'email@email.com',
    password: '************',
    repeatPassword: '************'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign up attempt:', formData);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleRepeatPasswordVisibility = () => setShowRepeatPassword(!showRepeatPassword);

  const EyeIcon = ({ show }) => (
    show ? (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    )
  );

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Mobile Layout - Single Column */}
      <div className="block lg:hidden">
        {/* Header */}
        <div className="p-6">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">Connected</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create an account</h2>
          <p className="text-gray-600 text-sm">To continue, fill out your personal info</p>
        </div>

        {/* Form Section */}
        <div className="px-6 pb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Name Surname"
              label="Full name"
              required
            />

            {/* Username */}
            <Input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              label="Username"
              required
            />

            {/* Email */}
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              label="E-mail"
              required
            />

            {/* Password */}
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              label="Password"
              required
              icon={<EyeIcon show={showPassword} />}
              onIconClick={togglePasswordVisibility}
            />

            {/* Repeat Password */}
            <Input
              type={showRepeatPassword ? "text" : "password"}
              name="repeatPassword"
              value={formData.repeatPassword}
              onChange={handleInputChange}
              label="Repeat password"
              required
              icon={<EyeIcon show={showRepeatPassword} />}
              onIconClick={toggleRepeatPasswordVisibility}
            />

            {/* Legal Text */}
            <div className="text-xs text-gray-600 leading-relaxed mt-6">
              By clicking Continue, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">Terms and Conditions</a>
              , confirm you have read our{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">Policy Privacy Notice</a>.
            </div>

            {/* Sign Up Button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              className="mt-6"
            >
              Sign up
            </Button>

            {/* Back to Login Link */}
            <div className="text-center mt-4">
              <span className="text-xs text-gray-600">
                Already have an account?{' '}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                onClick={onSwitchToLogin}
              >
                Log in
              </Button>
            </div>
          </form>
        </div>

        {/* Mobile Image */}
        <div className="h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-3xl">
          <div className="h-full flex items-center justify-center text-white">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <p className="text-lg font-semibold">Join the community!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Layout - Two Columns */}
      <div className="hidden lg:flex min-h-screen">
        {/* Left Column - Form */}
        <div className="flex-1 flex flex-col justify-center px-12 lg:px-16 xl:px-20">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">Connected</h1>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Create an account</h2>
            <p className="text-gray-600 text-lg">To continue, fill out your personal info</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 max-w-md">
            {/* Full Name */}
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Name Surname"
              label="Full name"
              required
            />

            {/* Username */}
            <Input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              label="Username"
              required
            />

            {/* Email */}
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              label="E-mail"
              required
            />

            {/* Password */}
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              label="Password"
              required
              icon={<EyeIcon show={showPassword} />}
              onIconClick={togglePasswordVisibility}
            />

            {/* Repeat Password */}
            <Input
              type={showRepeatPassword ? "text" : "password"}
              name="repeatPassword"
              value={formData.repeatPassword}
              onChange={handleInputChange}
              label="Repeat password"
              required
              icon={<EyeIcon show={showRepeatPassword} />}
              onIconClick={toggleRepeatPasswordVisibility}
            />

            {/* Legal Text */}
            <div className="text-sm text-gray-600 leading-relaxed mt-6">
              By clicking Continue, you agree to our{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">Terms and Conditions</a>
              , confirm you have read our{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 underline">Policy Privacy Notice</a>.
            </div>

            {/* Sign Up Button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              className="mt-6"
            >
              Sign up
            </Button>

            {/* Back to Login Link */}
            <div className="text-center mt-4">
              <span className="text-sm text-gray-600">
                Already have an account?{' '}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                onClick={onSwitchToLogin}
              >
                Log in
              </Button>
            </div>
          </form>
        </div>

        {/* Right Column - Image */}
        <div className="flex-1 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
          <div className="text-center text-white p-8">
            <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H17c-.8 0-1.54.37-2.01.99L13 12.5V22h7zm-7.5-10.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S14.83 13 14 13s-1.5-.67-1.5-1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2 16v-6H9V9c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v13h7.5z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Join the community!</h3>
            <p className="text-lg opacity-90">Connect with friends and share amazing moments</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpScreen;
