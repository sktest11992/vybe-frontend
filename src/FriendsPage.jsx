import React, { useState } from 'react';
import { Button, Card, Input, Avatar, IconButton } from './components';

const FriendsPage = () => {
  const [activeSubTab, setActiveSubTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for friends
  const friends = [
    {
      id: 1,
      name: 'Tony Spark',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 13,
      recentlyAdded: false,
      following: true
    },
    {
      id: 2,
      name: 'Lily Evans',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 63,
      recentlyAdded: true,
      following: false
    },
    {
      id: 3,
      name: 'Noah Ramirez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 5,
      recentlyAdded: true,
      following: false
    },
    {
      id: 4,
      name: 'Liam Morgen',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 39,
      recentlyAdded: false,
      following: true
    },
    {
      id: 5,
      name: 'Caleb Reed',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 3,
      recentlyAdded: false,
      following: false
    },
    {
      id: 6,
      name: 'Mia Parker',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 84,
      recentlyAdded: true,
      following: true
    },
    {
      id: 7,
      name: 'Isabel Cardon',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 23,
      recentlyAdded: false,
      following: false
    },
    {
      id: 8,
      name: 'Charlotte Gross',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 8,
      recentlyAdded: true,
      following: false
    },
    {
      id: 9,
      name: 'Samuel Wright',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 2,
      recentlyAdded: false,
      following: true
    },
    {
      id: 10,
      name: 'Henry Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 9,
      recentlyAdded: false,
      following: false
    },
    {
      id: 11,
      name: 'Ethan Mitchell',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 13,
      recentlyAdded: true,
      following: true
    },
    {
      id: 12,
      name: 'Hannah Moffat',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      mutualFriends: 4,
      recentlyAdded: false,
      following: false
    }
  ];

  // Filter friends based on active sub-tab
  const getFilteredFriends = () => {
    switch (activeSubTab) {
      case 'recently':
        return friends.filter(friend => friend.recentlyAdded);
      case 'following':
        return friends.filter(friend => friend.following);
      default:
        return friends;
    }
  };

  // Filter friends based on search query
  const getSearchedFriends = () => {
    const filteredFriends = getFilteredFriends();
    if (!searchQuery.trim()) return filteredFriends;
    
    return filteredFriends.filter(friend => 
      friend.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleFriendAction = (friendId, action) => {
    console.log(`${action} for friend ${friendId}`);
  };

  const SubTabButton = ({ id, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`px-4 py-2 text-sm font-medium transition-colors ${
        isActive
          ? 'text-blue-600 border-b-2 border-blue-600'
          : 'text-gray-500 hover:text-gray-700 hover:border-b-2 hover:border-gray-300'
      }`}
    >
      {label}
    </button>
  );

  const FriendCard = ({ friend }) => (
    <Card shadow="sm" padding="md" className="hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar 
            src={friend.avatar} 
            alt={friend.name}
            size="md"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-gray-900 truncate">{friend.name}</h4>
            <p className="text-sm text-gray-500">
              {friend.mutualFriends} mutual {friend.mutualFriends === 1 ? 'friend' : 'friends'}
            </p>
          </div>
        </div>
        
        <IconButton
          variant="default"
          size="sm"
          onClick={() => handleFriendAction(friend.id, 'options')}
          className="text-gray-400 hover:text-gray-600"
        >
          ⋯
        </IconButton>
      </div>
    </Card>
  );

  const filteredFriends = getSearchedFriends();

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">Connected</h1>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Type in search"
                  className="pl-10"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <IconButton variant="default" size="md">
                🔔
              </IconButton>
              <IconButton variant="default" size="md">
                💬
              </IconButton>
              <div className="flex items-center space-x-2">
                <Avatar 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                  alt="Ben Goro"
                  size="sm"
                />
                <span className="text-sm font-medium text-gray-900">Ben Goro</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Banner */}
      <div className="relative">
        <img 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop"
          alt="Cover photo"
          className="w-full h-48 md:h-64 lg:h-80 object-cover"
        />
        
        {/* Profile Picture Overlay */}
        <div className="absolute bottom-0 left-4 md:left-8 transform translate-y-1/2">
          <Avatar 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
            alt="Ben Goro"
            size="2xl"
            className="border-4 border-white shadow-lg"
          />
        </div>
      </div>

      {/* Profile Information */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-20 pb-6">
            <div className="mb-4 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Ben Goro
              </h1>
              <p className="text-lg text-gray-600">
                367 friends
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="primary"
                size="md"
                className="flex items-center space-x-2"
              >
                <span>👤</span>
                <span>Follow +</span>
              </Button>
              <Button
                variant="outline"
                size="md"
                className="flex items-center space-x-2"
              >
                <span>💬</span>
                <span>Message</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm transition-colors">
              Posts
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm transition-colors">
              About
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm transition-colors">
              Photos
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm transition-colors">
              Videos
            </button>
            <button className="py-4 px-1 border-b-2 border-blue-500 text-blue-600 font-medium text-sm">
              Friends
            </button>
          </div>
        </div>
      </div>

      {/* Friends Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Friends Header */}
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Friends</h2>
              
              {/* Sub-navigation Tabs */}
              <div className="flex items-center space-x-6 border-b border-gray-200">
                <SubTabButton
                  id="all"
                  label="All friends"
                  isActive={activeSubTab === 'all'}
                  onClick={setActiveSubTab}
                />
                <SubTabButton
                  id="recently"
                  label="Recently added"
                  isActive={activeSubTab === 'recently'}
                  onClick={setActiveSubTab}
                />
                <SubTabButton
                  id="following"
                  label="Following"
                  isActive={activeSubTab === 'following'}
                  onClick={setActiveSubTab}
                />
              </div>
            </div>

            {/* Search and Friend Requests */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
              </div>
              
              <Button
                variant="primary"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                Friend requests
              </Button>
            </div>
          </div>
        </div>

        {/* Friends Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFriends.map(friend => (
            <FriendCard key={friend.id} friend={friend} />
          ))}
        </div>

        {/* Empty State */}
        {filteredFriends.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">👥</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchQuery ? 'No friends found' : 'No friends in this category'}
            </h3>
            <p className="text-gray-500">
              {searchQuery 
                ? `No friends match "${searchQuery}"`
                : 'Try selecting a different category or add more friends'
              }
            </p>
          </div>
        )}

        {/* Load More Button */}
        {filteredFriends.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Load more friends
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
