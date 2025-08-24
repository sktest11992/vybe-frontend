import React, { useState } from 'react';
import { Button, Card, Input, Avatar, IconButton } from './components';

const ChatApplication = () => {
  const [selectedChat, setSelectedChat] = useState('ava');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for chats
  const chats = [
    {
      id: 'ethan',
      name: 'Ethan Reynolds',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'Ethan: R u here?',
      timestamp: 'now',
      unread: true
    },
    {
      id: 'ava',
      name: 'Ava Thompson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'Ava: LOL',
      timestamp: 'now',
      unread: true,
      isSelected: true
    },
    {
      id: 'pablo',
      name: 'Pablo Morandi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'Pablo: This is the...',
      timestamp: '12 m',
      unread: false
    },
    {
      id: 'olivia',
      name: 'Olivia Hayes',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'Olivia: Got the thing you...',
      timestamp: '1 h',
      unread: false
    },
    {
      id: 'isabel',
      name: 'Isabel Hughes',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'You: OK with me.',
      timestamp: '1 h',
      unread: false
    },
    {
      id: 'peter',
      name: 'Peter Pot',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'You: I bought a cat!',
      timestamp: '2 h',
      unread: false
    },
    {
      id: 'mason',
      name: 'Mason Cooper',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'You: U ghosted me???',
      timestamp: '9 h',
      unread: false
    },
    {
      id: 'sandy',
      name: 'Sandy Beach',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      lastMessage: 'Sandy: Saw you at the...',
      timestamp: '1 d',
      unread: false
    }
  ];

  // Mock data for messages
  const messages = [
    {
      id: 1,
      sender: 'ava',
      content: "Oh boy! You will manage. Just don't be late.",
      timestamp: 'Tues 9:11 PM',
      type: 'received'
    },
    {
      id: 2,
      sender: 'me',
      content: "I'm on my way but there is crying baby in a bus and I forgot my headphones at home. Uh....",
      timestamp: 'Tues 9:11 PM',
      type: 'sent'
    },
    {
      id: 3,
      sender: 'ava',
      content: "On my way.",
      timestamp: '10:00 PM',
      type: 'received'
    },
    {
      id: 4,
      sender: 'me',
      content: "I'm here. Where are you?",
      timestamp: '10:00 PM',
      type: 'sent'
    },
    {
      id: 5,
      sender: 'ava',
      content: "I may be late :)",
      timestamp: '10:00 PM',
      type: 'received'
    },
    {
      id: 6,
      sender: 'ava',
      content: "Oooooopsie.",
      timestamp: '10:00 PM',
      type: 'received'
    },
    {
      id: 7,
      sender: 'ava',
      content: "JK. I'm here :D :D :D",
      timestamp: '10:00 PM',
      type: 'received'
    },
    {
      id: 8,
      sender: 'me',
      content: "You are ridiculous!!!!!!!!!!!!!",
      timestamp: '10:00 PM',
      type: 'sent'
    },
    {
      id: 9,
      sender: 'ava',
      content: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
      timestamp: '10:00 PM',
      type: 'received',
      isImage: true
    }
  ];

  // Mock data for shared media
  const sharedMedia = [
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop'
  ];

  // Mock data for shared files
  const sharedFiles = [
    { name: 'Document.pdf', size: '1 MB' },
    { name: 'Doctor Appointment', size: '10 kB' },
    { name: 'Essay - Biology', size: '200 kB' },
    { name: 'Document.pdf', size: '1 MB' }
  ];

  // Mock data for shared links
  const sharedLinks = [
    { title: 'Linkedin profile', url: 'linkedin.com/in/ava' },
    { title: 'Online game', url: 'game.com/ava' },
    { title: 'Video', url: 'video.com/ava' }
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const ChatItem = ({ chat, isSelected, onClick }) => (
    <div
      onClick={() => onClick(chat.id)}
      className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
        isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'
      }`}
    >
      <div className="relative">
        <Avatar 
          src={chat.avatar} 
          alt={chat.name}
          size="md"
        />
        {chat.unread && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"></div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-gray-900 truncate">{chat.name}</h4>
          <span className="text-xs text-gray-500">{chat.timestamp}</span>
        </div>
        <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
      </div>
    </div>
  );

  const MessageBubble = ({ message }) => (
    <div className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xs lg:max-w-md ${
        message.type === 'sent' 
          ? 'bg-blue-500 text-white' 
          : 'bg-gray-200 text-gray-900'
      } rounded-lg px-4 py-2`}>
        {message.isImage ? (
          <img 
            src={message.content} 
            alt="Shared image"
            className="rounded-lg max-w-full"
          />
        ) : (
          <p className="text-sm">{message.content}</p>
        )}
        <div className={`text-xs mt-1 ${
          message.type === 'sent' ? 'text-blue-100' : 'text-gray-500'
        }`}>
          {message.timestamp}
        </div>
      </div>
    </div>
  );

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      <div className="flex h-screen">
        
        {/* Left Sidebar - Navigation */}
        <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4">
          <div className="mb-8">
            <button className="text-gray-400 hover:text-gray-600 mb-2">
              ←
            </button>
            <h1 className="text-xs font-bold text-blue-600 rotate-90 transform origin-center">
              Connected
            </h1>
          </div>
          
          <nav className="flex-1 space-y-6">
            <button className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              💬
            </button>
            <button className="w-10 h-10 text-gray-400 hover:text-gray-600 rounded-lg flex items-center justify-center">
              👥
            </button>
            <button className="w-10 h-10 text-gray-400 hover:text-gray-600 rounded-lg flex items-center justify-center">
              👪
            </button>
            <button className="w-10 h-10 text-gray-400 hover:text-gray-600 rounded-lg flex items-center justify-center">
              👤+
            </button>
            <button className="w-10 h-10 text-gray-400 hover:text-gray-600 rounded-lg flex items-center justify-center">
              ⚙️
            </button>
            <button className="w-10 h-10 text-gray-400 hover:text-gray-600 rounded-lg flex items-center justify-center">
              📁
            </button>
          </nav>
        </div>

        {/* Middle Column - Chat List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Chats</h2>
              <IconButton
                variant="primary"
                size="sm"
                className="w-8 h-8 rounded-full"
              >
                +
              </IconButton>
            </div>
            
            {/* Search */}
            <div className="relative">
              <Input
                type="text"
                placeholder="Search in chats"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </div>
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {chats.map(chat => (
              <ChatItem
                key={chat.id}
                chat={chat}
                isSelected={chat.id === selectedChat}
                onClick={setSelectedChat}
              />
            ))}
          </div>
        </div>

        {/* Right Column - Chat Details */}
        <div className="flex-1 flex flex-col">
          {selectedChatData ? (
            <>
              {/* Chat Header */}
              <div className="bg-white border-b border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar 
                      src={selectedChatData.avatar} 
                      alt={selectedChatData.name}
                      size="md"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedChatData.name}</h3>
                      <p className="text-sm text-green-600">Online now</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <IconButton variant="default" size="sm">
                      🔍
                    </IconButton>
                    <IconButton variant="default" size="sm">
                      📞
                    </IconButton>
                    <IconButton variant="default" size="sm">
                      📹
                    </IconButton>
                    <IconButton variant="default" size="sm">
                      ✕
                    </IconButton>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(message => (
                  <MessageBubble key={message.id} message={message} />
                ))}
              </div>

              {/* Message Input */}
              <div className="bg-white border-t border-gray-200 p-4">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                  <IconButton variant="default" size="sm">
                    +
                  </IconButton>
                  <IconButton variant="default" size="sm">
                    📷
                  </IconButton>
                  <IconButton variant="default" size="sm">
                    🎬
                  </IconButton>
                  <Input
                    type="text"
                    placeholder="Aa"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1"
                  />
                  <IconButton variant="default" size="sm">
                    😊
                  </IconButton>
                  <IconButton variant="primary" size="sm" type="submit">
                    ✈️
                  </IconButton>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <span className="text-6xl mb-4 block">💬</span>
                <p>Select a chat to start messaging</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Chat Details */}
        {selectedChatData && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">Chat details</h3>
                <IconButton variant="default" size="sm">
                  ✕
                </IconButton>
              </div>
            </div>

            {/* Quick Access Icons */}
            <div className="p-4 border-b border-gray-200">
              <div className="grid grid-cols-4 gap-4">
                <IconButton variant="default" size="lg" className="w-12 h-12">
                  📷
                </IconButton>
                <IconButton variant="default" size="lg" className="w-12 h-12">
                  📄
                </IconButton>
                <IconButton variant="default" size="lg" className="w-12 h-12">
                  🔗
                </IconButton>
                <IconButton variant="default" size="lg" className="w-12 h-12">
                  🔔
                </IconButton>
              </div>
            </div>

            {/* Shared Media */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Shared media (286)</h4>
                <IconButton variant="default" size="sm">
                  →
                </IconButton>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {sharedMedia.map((media, index) => (
                  <img
                    key={index}
                    src={media}
                    alt={`Shared media ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>

            {/* Shared Files */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Shared files (4)</h4>
                <IconButton variant="default" size="sm">
                  →
                </IconButton>
              </div>
              <div className="space-y-2">
                {sharedFiles.map((file, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                    <span>📄</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">{file.size}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Links */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Shared links (3)</h4>
                <IconButton variant="default" size="sm">
                  →
                </IconButton>
              </div>
              <div className="space-y-2">
                {sharedLinks.map((link, index) => (
                  <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                    <span>🔗</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{link.title}</p>
                      <p className="text-xs text-gray-500 truncate">{link.url}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatApplication;
