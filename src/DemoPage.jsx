import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';
import EmailVerificationScreen from './EmailVerificationScreen';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import SocialMediaDashboard from './SocialMediaDashboard';
import UserProfileScreen from './UserProfileScreen';
import ChatApplication from './ChatApplication';
import StoriesFeature from './StoriesFeature';
import FriendsPage from './FriendsPage';

const DemoPage = () => {
  const [currentScreen, setCurrentScreen] = useState('login');

  const switchToSignUp = () => setCurrentScreen('signup');
  const switchToLogin = () => setCurrentScreen('login');
  const switchToEmailVerification = () => setCurrentScreen('email-verification');
  const switchToForgotPassword = () => setCurrentScreen('forgot-password');
  const switchToDashboard = () => setCurrentScreen('dashboard');
  const switchToProfile = () => setCurrentScreen('profile');
  const switchToChat = () => setCurrentScreen('chat');
  const switchToStories = () => setCurrentScreen('stories');
  const switchToFriends = () => setCurrentScreen('friends');
  const handleVerificationComplete = () => {
    alert('Email verified successfully!');
    setCurrentScreen('login');
  };
  const handleInstructionsSent = (email) => {
    console.log('Password reset instructions sent to:', email);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={switchToLogin}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'login'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Login Screen
            </button>
            <button
              onClick={switchToSignUp}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'signup'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Sign Up Screen
            </button>
            <button
              onClick={switchToEmailVerification}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'email-verification'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Email Verification
            </button>
            <button
              onClick={switchToForgotPassword}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'forgot-password'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Forgot Password
            </button>
            <button
              onClick={switchToDashboard}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Social Dashboard
            </button>
            <button
              onClick={switchToProfile}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'profile'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              User Profile
            </button>
            <button
              onClick={switchToChat}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'chat'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Chat App
            </button>
            <button
              onClick={switchToStories}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'stories'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Stories
            </button>
            <button
              onClick={switchToFriends}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                currentScreen === 'friends'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Friends Page
            </button>
          </div>
        </div>
      </div>

      {/* Screen Content */}
      <div className="py-8">
        {currentScreen === 'login' ? (
          <LoginScreen 
            onSwitchToSignUp={switchToSignUp} 
            onForgotPassword={switchToForgotPassword}
          />
        ) : currentScreen === 'signup' ? (
          <SignUpScreen onSwitchToLogin={switchToLogin} />
        ) : currentScreen === 'email-verification' ? (
          <EmailVerificationScreen 
            onVerificationComplete={handleVerificationComplete}
            onBackToLogin={switchToLogin}
          />
        ) : currentScreen === 'dashboard' ? (
          <SocialMediaDashboard />
        ) : currentScreen === 'profile' ? (
          <UserProfileScreen />
        ) : currentScreen === 'chat' ? (
          <ChatApplication />
        ) : currentScreen === 'stories' ? (
          <StoriesFeature />
        ) : currentScreen === 'friends' ? (
          <FriendsPage />
        ) : (
          <ForgotPasswordScreen 
            onBackToLogin={switchToLogin}
            onInstructionsSent={handleInstructionsSent}
          />
        )}
      </div>
    </div>
  );
};

export default DemoPage;
