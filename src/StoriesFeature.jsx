import React, { useState } from 'react';
import { Button, Card, Input, Avatar, IconButton } from './components';

const StoriesFeature = () => {
  const [selectedStory, setSelectedStory] = useState('ava');
  const [replyText, setReplyText] = useState('');

  // Mock data for stories
  const stories = [
    {
      id: 'ben',
      name: 'Ben Goro',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      timeAgo: '20 h ago',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
      isYourStory: true
    },
    {
      id: 'mark',
      name: 'Mark Larsen',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      timeAgo: '5 minutes ago',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop'
    },
    {
      id: 'ava',
      name: 'Ava Thompson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      timeAgo: '20 minutes ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
      isSelected: true
    },
    {
      id: 'peter',
      name: 'Peter Pot',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      timeAgo: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop'
    },
    {
      id: 'amelie',
      name: 'Amelie Shiba',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      timeAgo: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=300&h=200&fit=crop'
    },
    {
      id: 'ethan',
      name: 'Ethan Reynolds',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      timeAgo: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop'
    }
  ];

  const selectedStoryData = stories.find(story => story.id === selectedStory);

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (replyText.trim()) {
      console.log('Sending reply:', replyText);
      setReplyText('');
    }
  };

  const StoryItem = ({ story, isSelected, onClick }) => (
    <div
      onClick={() => onClick(story.id)}
      className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
        isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'
      }`}
    >
      <Avatar 
        src={story.avatar} 
        alt={story.name}
        size="md"
      />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 truncate">{story.name}</h4>
        <p className="text-sm text-gray-500">{story.timeAgo}</p>
      </div>
    </div>
  );

  const StoryPreview = ({ story, position, onClick }) => (
    <div className={`${position === 'left' ? 'order-1' : position === 'right' ? 'order-3' : 'order-2'} 
      ${position === 'center' ? 'flex-1' : 'w-64'} h-full`}>
      <Card shadow="lg" className="h-full overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Avatar 
                src={story.avatar} 
                alt={story.name}
                size="sm"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{story.name}</h4>
                <p className="text-sm text-gray-500">{story.timeAgo}</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 relative">
            <img 
              src={story.image} 
              alt={story.name}
              className="w-full h-full object-cover"
            />
            
            {/* Navigation Arrows */}
            {position === 'left' && (
              <button 
                onClick={() => onClick('prev')}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors"
              >
                ←
              </button>
            )}
            
            {position === 'right' && (
              <button 
                onClick={() => onClick('next')}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors"
              >
                →
              </button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );

  const ActiveStoryViewer = ({ story }) => (
    <div className="flex-1 h-full relative">
      <Card shadow="2xl" className="h-full overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200">
            <div className="h-full bg-blue-500 animate-pulse" style={{ width: '60%' }}></div>
          </div>

          {/* Header */}
          <div className="p-4 border-b border-gray-200 bg-white/90 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar 
                  src={story.avatar} 
                  alt={story.name}
                  size="sm"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{story.name}</h4>
                  <p className="text-sm text-gray-500">{story.timeAgo}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <IconButton variant="default" size="sm">
                  🔇
                </IconButton>
                <IconButton variant="default" size="sm">
                  ⏸️
                </IconButton>
                <IconButton variant="default" size="sm">
                  ⋯
                </IconButton>
              </div>
            </div>
          </div>

          {/* Main Image */}
          <div className="flex-1 relative">
            <img 
              src={story.image} 
              alt={story.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Interaction Area */}
          <div className="p-4 bg-white/90 backdrop-blur-sm">
            {/* Reply Input */}
            <form onSubmit={handleReplySubmit} className="mb-4">
              <Input
                type="text"
                placeholder="Write a reply"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="mb-3"
              />
            </form>

            {/* Reaction Buttons */}
            <div className="flex items-center justify-center space-x-4">
              <button className="w-10 h-10 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center transition-colors">
                ❤️
              </button>
              <button className="w-10 h-10 bg-yellow-100 hover:bg-yellow-200 rounded-full flex items-center justify-center transition-colors">
                😊
              </button>
              <button className="w-10 h-10 bg-purple-100 hover:bg-purple-200 rounded-full flex items-center justify-center transition-colors">
                😠
              </button>
              <button className="w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-full flex items-center justify-center transition-colors">
                😲
              </button>
              <button className="w-10 h-10 bg-blue-100 hover:bg-blue-200 rounded-full flex items-center justify-center transition-colors">
                👍
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      <div className="flex h-screen">
        
        {/* Left Sidebar - Stories List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="mb-2">
              <h1 className="text-sm font-bold text-blue-600">Connected</h1>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Stories</h2>
            
            {/* Action Buttons */}
            <div className="flex space-x-3 mt-4">
              <Button variant="outline" size="sm">
                Settings
              </Button>
              <Button variant="outline" size="sm">
                Archive
              </Button>
            </div>
          </div>

          {/* Your Story */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Your story</h3>
            <StoryItem
              story={stories.find(s => s.isYourStory)}
              onClick={setSelectedStory}
            />
          </div>

          {/* Followed Stories */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Followed stories</h3>
              <div className="space-y-2">
                {stories.filter(story => !story.isYourStory).map(story => (
                  <StoryItem
                    key={story.id}
                    story={story}
                    isSelected={story.id === selectedStory}
                    onClick={setSelectedStory}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Story Viewer */}
        <div className="flex-1 bg-gray-100 p-6">
          <div className="h-full flex space-x-6">
            {/* Left Story Preview */}
            <StoryPreview
              story={stories.find(s => s.id === 'mark')}
              position="left"
              onClick={(action) => console.log(action)}
            />

            {/* Active Story Viewer */}
            <ActiveStoryViewer story={selectedStoryData} />

            {/* Right Story Preview */}
            <StoryPreview
              story={stories.find(s => s.id === 'peter')}
              position="right"
              onClick={(action) => console.log(action)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoriesFeature;
