import React, { useState } from 'react';
import { Button, Card, Input } from './components';

const ForgotPasswordScreen = ({ onBackToLogin, onInstructionsSent }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Simulate API call to send reset instructions
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess(true);
      onInstructionsSent?.(email);
    } catch (err) {
      setError('Failed to send instructions. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-300 flex items-center justify-center p-4 font-['Inter',sans-serif]">
        <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
          <Card shadow="2xl" padding="lg" rounded="2xl" className="bg-white text-center">
            
            {/* Success Icon */}
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            {/* Success Message */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Check your email
            </h1>
            <p className="text-sm md:text-base text-gray-600 mb-6">
              We've sent password reset instructions to{' '}
              <span className="font-medium text-gray-800">{email}</span>
            </p>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                onClick={() => window.open('https://mail.google.com', '_blank')}
              >
                Open Email App
              </Button>
              
              {onBackToLogin && (
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={onBackToLogin}
                >
                  Back to Login
                </Button>
              )}
            </div>

            {/* Additional Help */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Didn't receive the email? Check your spam folder or{' '}
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-blue-600 hover:text-blue-700 underline"
                >
                  try again
                </button>
              </p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center p-4 font-['Inter',sans-serif]">
      {/* Main Container */}
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
        {/* Main Card */}
        <Card shadow="2xl" padding="lg" rounded="2xl" className="bg-white">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-4">
              Forgot Password
            </h1>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              Enter your email address below to receive instructions on how to reset your password.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <Input
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                label="Email address"
                placeholder="Enter your email address"
                required
                error={error}
                autoComplete="email"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              loading={isSubmitting}
              disabled={isSubmitting || !email.trim()}
            >
              Send Instructions
            </Button>
          </form>

          {/* Back to Login Link */}
          {onBackToLogin && (
            <div className="text-center mt-6 pt-6 border-t border-gray-200">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onBackToLogin}
                className="text-blue-600 hover:text-blue-700"
              >
                ← Back to Login
              </Button>
            </div>
          )}

          {/* Additional Help */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500">
              Remember your password?{' '}
              {onBackToLogin && (
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="text-blue-600 hover:text-blue-700 underline"
                >
                  Sign in here
                </button>
              )}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;
