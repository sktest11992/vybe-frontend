import React, { useState } from 'react';
import { Button, Card, Input, Avatar, IconButton } from './components';

const UserProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [postContent, setPostContent] = useState('');

  // Mock data for profile
  const profile = {
    name: 'Ben Goro',
    friends: 367,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    coverPhoto: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop',
    bio: 'Add bio',
    details: 'Edit details',
    hobbies: 'Add hobbies'
  };

  // Mock data for photos
  const photos = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
      alt: 'Person on reflective surface'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=200&h=200&fit=crop',
      alt: 'Person in front of circular mirror'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop',
      alt: 'Three people hugging'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      alt: 'Stone building'
    }
  ];

  // Mock data for posts
  const posts = [
    {
      id: 1,
      author: 'Ben Goro',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      content: "I picked up on martial arts and I love it. Here are some photos from my training sessions and gym classes. My body is my temple!",
      timestamp: '1 hour ago',
      feeling: 'happy',
      images: [
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop'
      ],
      likes: 45,
      comments: 12,
      shares: 3
    }
  ];

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (postContent.trim()) {
      console.log('New post:', postContent);
      setPostContent('');
    }
  };

  const PostCard = ({ post }) => (
    <Card shadow="md" padding="md" className="mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Avatar 
            src={post.avatar} 
            alt={post.author}
            size="md"
            className="mr-3"
          />
          <div>
            <div className="font-semibold text-gray-900">{post.author}</div>
            <div className="text-sm text-gray-500">
              {post.author} is feeling {post.feeling}
            </div>
            <div className="text-sm text-gray-500">{post.timestamp}</div>
          </div>
        </div>
        <IconButton
          variant="default"
          size="sm"
          onClick={() => console.log('Post options')}
        >
          ⋯
        </IconButton>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && (
        <div className="mb-4 grid grid-cols-2 gap-2">
          {post.images.map((image, index) => (
            <div key={index} className="aspect-square">
              <img 
                src={image} 
                alt={`Post ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6">
          <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
            <span>👍</span>
            <span className="text-sm">{post.likes}</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
            <span>💬</span>
            <span className="text-sm">{post.comments}</span>
          </button>
          <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
            <span>✈️</span>
            <span className="text-sm">{post.shares}</span>
          </button>
        </div>
      </div>
    </Card>
  );

  const TabButton = ({ id, label, icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors ${
        isActive
          ? 'border-blue-500 text-blue-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </button>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posts':
        return (
          <div>
            {/* Create Post */}
            <Card shadow="md" padding="md" className="mb-6">
              <div className="flex items-start space-x-3">
                <Avatar 
                  src={profile.avatar} 
                  alt={profile.name}
                  size="md"
                />
                <div className="flex-1">
                  <form onSubmit={handlePostSubmit}>
                    <Input
                      type="text"
                      placeholder="What's on your mind?"
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      className="mb-3"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <button type="button" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                          <span>📷</span>
                          <span className="text-sm">Photo</span>
                        </button>
                        <button type="button" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                          <span>🎥</span>
                          <span className="text-sm">Video</span>
                        </button>
                        <button type="button" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                          <span>📍</span>
                          <span className="text-sm">Location</span>
                        </button>
                        <button type="button" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
                          <span>😊</span>
                          <span className="text-sm">Feeling</span>
                        </button>
                      </div>
                      <Button
                        type="submit"
                        variant="primary"
                        size="sm"
                        disabled={!postContent.trim()}
                      >
                        Post
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </Card>

            {/* Posts */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Posts</h2>
              {posts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-6">
            <Card shadow="md" padding="lg">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Bio</span>
                  <Button variant="outline" size="sm">Add bio</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Details</span>
                  <Button variant="outline" size="sm">Edit details</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Hobbies</span>
                  <Button variant="outline" size="sm">Add hobbies</Button>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'photos':
        return (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Photos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map(photo => (
                <div key={photo.id} className="aspect-square">
                  <img 
                    src={photo.src} 
                    alt={photo.alt}
                    className="w-full h-full object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case 'videos':
        return (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Videos</h2>
            <div className="text-center py-12 text-gray-500">
              <span className="text-4xl mb-4 block">🎥</span>
              <p>No videos uploaded yet</p>
            </div>
          </div>
        );

      case 'friends':
        return (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Friends</h2>
            <div className="text-center py-12 text-gray-500">
              <span className="text-4xl mb-4 block">👥</span>
              <p>Friend list will appear here</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-purple-600">Connected</h1>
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
                  src={profile.avatar} 
                  alt={profile.name}
                  size="sm"
                />
                <span className="text-sm font-medium text-gray-900">{profile.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Banner */}
      <div className="relative">
        <img 
          src={profile.coverPhoto} 
          alt="Cover photo"
          className="w-full h-48 md:h-64 lg:h-80 object-cover"
        />
        
        {/* Profile Picture Overlay */}
        <div className="absolute bottom-0 left-4 md:left-8 transform translate-y-1/2">
          <Avatar 
            src={profile.avatar} 
            alt={profile.name}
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
                {profile.name}
              </h1>
              <p className="text-lg text-gray-600">
                {profile.friends} friends
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="primary"
                size="md"
                className="flex items-center space-x-2"
              >
                <span>👤</span>
                <span>Follow</span>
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
            <TabButton
              id="posts"
              label="Posts"
              isActive={activeTab === 'posts'}
              onClick={setActiveTab}
            />
            <TabButton
              id="about"
              label="About"
              isActive={activeTab === 'about'}
              onClick={setActiveTab}
            />
            <TabButton
              id="photos"
              label="Photos"
              isActive={activeTab === 'photos'}
              onClick={setActiveTab}
            />
            <TabButton
              id="videos"
              label="Videos"
              isActive={activeTab === 'videos'}
              onClick={setActiveTab}
            />
            <TabButton
              id="friends"
              label="Friends"
              isActive={activeTab === 'friends'}
              onClick={setActiveTab}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Basic Info Card */}
              <Card shadow="md" padding="md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Basic info</h3>
                </div>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    className="justify-start"
                  >
                    <span className="mr-2">✏️</span>
                    Add bio
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    className="justify-start"
                  >
                    <span className="mr-2">👤</span>
                    Edit details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    className="justify-start"
                  >
                    <span className="mr-2">🤸</span>
                    Add hobbies
                  </Button>
                </div>
              </Card>

              {/* Photos Card */}
              <Card shadow="md" padding="md">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Photos</h3>
                  <IconButton variant="default" size="sm">
                    →
                  </IconButton>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {photos.slice(0, 4).map(photo => (
                    <div key={photo.id} className="aspect-square">
                      <img 
                        src={photo.src} 
                        alt={photo.alt}
                        className="w-full h-full object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileScreen;
