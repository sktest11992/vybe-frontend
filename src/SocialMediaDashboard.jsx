import React, { useState } from 'react';
import { Button, Card, Input } from './components';

const SocialMediaDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [postContent, setPostContent] = useState('');

  // Mock data for posts
  const posts = [
    {
      id: 1,
      author: 'Robert Hammond',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      content: "My wife prepared a surprise trip for me. I'm so thankful and I love her very much. Here are some of the best shots from our trip to Sri Lanka. 😊",
      timestamp: '20 min. ago',
      feeling: 'happy',
      images: [
        'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop'
      ],
      likes: 230,
      comments: 6,
      shares: 2
    },
    {
      id: 2,
      author: 'Amelie Shiba',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      content: "I'm selling these clothes. Anyone interested? Or shall we do a swap evening at mine? 😉",
      timestamp: 'Thursday, 17 August 10:40 AM',
      type: 'photo_album',
      images: [
        'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=150&h=150&fit=crop',
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop',
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=150&h=150&fit=crop',
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=150&h=150&fit=crop'
      ],
      likes: 18,
      comments: 2,
      shares: 0
    },
    {
      id: 3,
      author: 'Pablo Morandi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      content: "I went to a gig and this tall guy decided to stand in front of me so I saw nothing. I'm fuming. 😡",
      timestamp: 'Wednesday, 16 August 2:20 PM',
      likes: 18,
      comments: 2,
      shares: 0
    }
  ];

  // Mock data for events
  const upcomingEvents = [
    { name: 'Garden BBQ', icon: '🍖', location: "Tom's Garden", date: 'Sat 16 June' },
    { name: 'City Council Vote', icon: '🏛️', location: 'Town Hall', date: 'Sat 16 June' },
    { name: 'Post-punk Festival', icon: '🎵', location: "Tom's Garden", date: 'Sat 16 June' },
    { name: 'Maybe Boring Stand-up', icon: '🎤', location: "Tom's Garden", date: 'Sat 16 June' },
    { name: 'Yeboncé Tour 2023', icon: '🎵', location: "Tom's Garden", date: 'Sat 16 June' }
  ];

  // Mock data for birthdays
  const birthdays = [
    { name: 'Bob Hammond', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face', age: 28, date: '20 August' },
    { name: 'Haarper Mitchell', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face', age: 21, date: '20 August' },
    { name: 'Mason Cooper', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face', age: 30, date: '22 August' },
    { name: 'Isabel Hughes', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face', age: 18, date: '1 September' }
  ];

  // Mock data for online contacts
  const onlineContacts = [
    'Mark Larsen', 'Ethan Reynolds', 'Ava Thompson', 'Haarper Mitchell', 'Pablo Morandi',
    'Isabel Hughes', 'Peter Pot', 'Amelie Shiba', 'Bob Hammond', 'Mason Cooper'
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
      <div className="flex items-center mb-4">
        <img 
          src={post.avatar} 
          alt={post.author}
          className="w-10 h-10 rounded-full mr-3"
        />
        <div className="flex-1">
          <div className="font-semibold text-gray-900">{post.author}</div>
          <div className="text-sm text-gray-500">
            {post.feeling && `${post.author} is feeling ${post.feeling}`}
            {post.type === 'photo_album' && `${post.author} created a photo album`}
            {!post.feeling && !post.type && post.timestamp}
          </div>
          {post.feeling && <div className="text-sm text-gray-500">{post.timestamp}</div>}
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed">{post.content}</p>
      </div>

      {/* Post Images */}
      {post.images && (
        <div className={`mb-4 grid gap-2 ${
          post.images.length === 1 ? 'grid-cols-1' :
          post.images.length === 2 ? 'grid-cols-2' :
          post.images.length === 3 ? 'grid-cols-2' :
          'grid-cols-2'
        }`}>
          {post.images.map((image, index) => (
            <div key={index} className={`${
              post.images.length === 3 && index === 2 ? 'col-span-2' : ''
            }`}>
              <img 
                src={image} 
                alt={`Post ${index + 1}`}
                className="w-full h-32 object-cover rounded-lg"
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

  const WidgetCard = ({ title, children, className = '' }) => (
    <Card shadow="sm" padding="md" className={`mb-6 ${className}`}>
      <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </Card>
  );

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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                🔔
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                ❓
              </button>
              <div className="flex items-center space-x-2">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                  alt="Ben Goro"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-gray-900">Ben Goro</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar - Navigation */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <Card shadow="sm" padding="md" className="mb-6">
                <nav className="space-y-2">
                  <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <span>🏠</span>
                    <span className="text-gray-700">Home</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <span>👤</span>
                    <span className="text-gray-700">Profile</span>
                  </a>
                </nav>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Favorites</h4>
                  <nav className="space-y-2">
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>💬</span>
                      <span className="text-gray-700">Messages</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>👥</span>
                      <span className="text-gray-700">Friends</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg bg-blue-50 text-blue-700 font-medium">
                      <span>☰</span>
                      <span>Feed</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>📚</span>
                      <span className="text-gray-700">Stories</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>📅</span>
                      <span className="text-gray-700">Events</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>💡</span>
                      <span className="text-gray-700">Memories</span>
                    </a>
                  </nav>
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Groups</h4>
                  <nav className="space-y-2">
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>🐕</span>
                      <span className="text-gray-700">Dog Lovers</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>🎮</span>
                      <span className="text-gray-700">GamerZzZz</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>🌍</span>
                      <span className="text-gray-700">Travel Girls.</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>🐱</span>
                      <span className="text-gray-700">cat memez</span>
                    </a>
                  </nav>
                </div>

                <div className="border-t border-gray-100 mt-4 pt-4">
                  <nav className="space-y-2">
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>❓</span>
                      <span className="text-gray-700">Help & Support</span>
                    </a>
                    <a href="#" className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span>↪️</span>
                      <span className="text-gray-700">Log out</span>
                    </a>
                  </nav>
                </div>
              </Card>
            </div>
          </div>

          {/* Main Content - Feed */}
          <div className="lg:col-span-7">
            {/* Create Post */}
            <Card shadow="md" padding="md" className="mb-6">
              <div className="flex items-start space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
                  alt="Your profile"
                  className="w-10 h-10 rounded-full"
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

            {/* Posts Feed */}
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {/* Right Sidebar - Widgets */}
          <div className="lg:col-span-3">
            <div className="sticky top-24">
              {/* Upcoming Events */}
              <WidgetCard title="Your upcoming events">
                <div className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="text-lg">{event.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{event.name}</div>
                        <div className="text-sm text-gray-500">{event.date}, {event.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </WidgetCard>

              {/* Birthdays */}
              <WidgetCard title="Birthdays">
                <div className="space-y-3">
                  {birthdays.map((person, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <img 
                        src={person.avatar} 
                        alt={person.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{person.name}</div>
                        <div className="text-sm text-gray-500">Turning {person.age} years old</div>
                        <div className="text-xs text-gray-400">{person.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </WidgetCard>

              {/* Advertisement */}
              <WidgetCard title="Advertisement">
                <div className="text-center">
                  <img 
                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=150&fit=crop"
                    alt="Summer sale"
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <p className="text-sm text-gray-700">
                    Summer sale is on! Buy your loved pieces with reduced prices up to 70% off!
                  </p>
                </div>
              </WidgetCard>

              {/* Community Chats */}
              <WidgetCard title="Community chats">
                <div className="space-y-2">
                  {['Dog Lovers', 'Copenhagen friends', 'Y2K Car owners'].map((chat, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="text-lg">
                        {chat === 'Dog Lovers' ? '🐕' : chat === 'Copenhagen friends' ? '👥' : '🚗'}
                      </span>
                      <span className="text-gray-700">{chat}</span>
                    </div>
                  ))}
                </div>
              </WidgetCard>

              {/* Group Chats */}
              <WidgetCard title="Group chats">
                <div className="space-y-2">
                  {[
                    { name: 'Grill party org', icon: '🍖' },
                    { name: 'Sneaker freaks', icon: '👟' },
                    { name: 'Music in the city', icon: '🎵' },
                    { name: 'School org', icon: '🎓' }
                  ].map((chat, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="text-lg">{chat.icon}</span>
                      <span className="text-gray-700">{chat.name}</span>
                    </div>
                  ))}
                </div>
              </WidgetCard>

              {/* Online Contacts */}
              <WidgetCard title="Online contacts">
                <div className="space-y-2">
                  {onlineContacts.map((contact, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{contact}</span>
                    </div>
                  ))}
                </div>
              </WidgetCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaDashboard;
