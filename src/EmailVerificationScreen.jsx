import React, { useState, useEffect } from 'react';
import { Button, Card, OTPInput } from './components';

const EmailVerificationScreen = ({ onVerificationComplete, onBackToLogin }) => {
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);

  // Mock email - in real app this would come from props or context
  const maskedEmail = 'e****@e****.com';

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleOTPChange = (value) => {
    setOtp(value);
    setError(''); // Clear error when user types
  };

  const handleOTPComplete = (value) => {
    setOtp(value);
    // Auto-submit when 6 digits are entered
    if (value.length === 6) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock validation - in real app this would be an API call
      if (otp === '123456') {
        onVerificationComplete?.();
      } else {
        setError('Invalid verification code. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(30); // 30 second cooldown
    setError('');

    try {
      // Simulate API call to resend code
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In real app, you'd show a success message
    } catch (err) {
      setError('Failed to resend code. Please try again.');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center p-4 font-['Inter',sans-serif]">
      {/* Main Container */}
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl">
        {/* Main Card */}
        <Card shadow="2xl" padding="lg" rounded="2xl" className="bg-white">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Confirm your email address
            </h1>
            <div className="space-y-2">
              <p className="text-sm md:text-base text-gray-600">
                We have sent a 6-digit code to{' '}
                <span className="font-medium text-gray-800">{maskedEmail}</span>
              </p>
              <p className="text-sm md:text-base text-gray-600">
                Enter it below
              </p>
            </div>
          </div>

          {/* OTP Input */}
          <div className="mb-8">
            <OTPInput
              length={6}
              value={otp}
              onChange={handleOTPChange}
              onComplete={handleOTPComplete}
              error={!!error}
              disabled={isSubmitting}
            />
            
            {/* Error Message */}
            {error && (
              <p className="text-sm text-red-600 text-center mt-3">
                {error}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* Continue Button */}
            <Button
              type="button"
              variant="primary"
              size="md"
              fullWidth
              loading={isSubmitting}
              disabled={otp.length !== 6 || isSubmitting}
              onClick={handleSubmit}
            >
              Continue
            </Button>

            {/* Resend Code Button */}
            <div className="text-center">
              {canResend ? (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleResendCode}
                  disabled={isSubmitting}
                >
                  Request a new code
                </Button>
              ) : (
                <div className="text-sm text-gray-500">
                  Resend code in {formatTime(resendTimer)}
                </div>
              )}
            </div>
          </div>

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
        </Card>
      </div>
    </div>
  );
};

export default EmailVerificationScreen;
