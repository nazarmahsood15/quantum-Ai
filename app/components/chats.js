'use client';
import ChatSettingsSlide from '../components/ChatSettingsSlide';


import { useState, useRef, useEffect, useCallback } from 'react';

// Enhanced icons with micro-animations
const SparkleIcon = ({ className = "", animated = false, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" 
       className={`${className} ${animated ? 'animate-sparkle' : ''} transition-all duration-300 hover:scale-110 cursor-pointer`}>
    <path d="M12 2L9.88 7.12L4 8l4.47 4.34L7.24 18L12 15.31L16.76 18l-1.23-5.66L20 8l-5.88-.88L12 2z" 
          fill="url(#sparkleGradient)" className="drop-shadow-lg"/>
    <defs>
      <linearGradient id="sparkleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F472B6" />
        <stop offset="50%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
  </svg>
);

const SendIcon = ({ className = "" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={`${className} transition-transform duration-200`}>
    <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" fill="currentColor"/>
  </svg>
);

const MicIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 1C10.3431 1 9 2.34315 9 4V12C9 13.6569 10.3431 15 12 15C13.6569 15 15 13.6569 15 12V4C15 2.34315 13.6569 1 12 1Z" stroke="currentColor" strokeWidth="2"/>
    <path d="M19 10V12C19 16.4183 15.4183 20 11 20H13C17.4183 20 21 16.4183 21 12V10" stroke="currentColor" strokeWidth="2"/>
    <path d="M12 20V24M8 24H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const AttachIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59722 21.9983 8.005 21.9983C6.41278 21.9983 4.88583 21.3658 3.76 20.24C2.63417 19.1142 2.00166 17.5872 2.00166 15.995C2.00166 14.4028 2.63417 12.8758 3.76 11.75L12.33 3.18C13.0806 2.42944 14.0987 2.00867 15.16 2.00867C16.2213 2.00867 17.2394 2.42944 17.99 3.18C18.7406 3.93056 19.1613 4.94867 19.1613 6.01C19.1613 7.07133 18.7406 8.08944 17.99 8.84L9.41 17.41C9.03494 17.7851 8.52556 17.9961 7.995 17.9961C7.46444 17.9961 6.95506 17.7851 6.58 17.41C6.20494 17.0349 5.99389 16.5256 5.99389 15.995C5.99389 15.4644 6.20494 14.9551 6.58 14.58L14.5 6.66" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EmojiIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 14S9.5 16 12 16S16 14 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="9" y1="9" x2="9.01" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <line x1="15" y1="9" x2="15.01" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const BookmarkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M19 21L12 16L5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ShareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="2"/>
    <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
    <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="2"/>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="currentColor" strokeWidth="2"/>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const RegenerateIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M1 4V10H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M23 20V14H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20.49 9C19.9828 7.56678 19.1209 6.28392 17.9845 5.27304C16.8482 4.26216 15.4745 3.55682 13.9917 3.21834C12.5089 2.87986 10.9652 2.91902 9.50481 3.33329C8.04437 3.74757 6.70779 4.52437 5.64 5.59L1 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3.51 15C4.01719 16.4332 4.87906 17.7161 6.01547 18.727C7.15189 19.7378 8.52547 20.4432 10.0083 20.7817C11.4911 21.1201 13.0348 21.081 14.4952 20.6667C15.9556 20.2524 17.2922 19.4756 18.36 18.41L23 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


// Advanced particle system
const ParticleSystem = ({ theme }) => {
  const [particles, setParticles] = useState([]);
  
  
  useEffect(() => {
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      color: theme === 'cosmic' ? '#F472B6' : theme === 'midnight' ? '#3B82F6' : '#F97316',
    }));
    setParticles(newParticles);
  }, [theme]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float-particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            animationDuration: `${particle.speed * 10}s`,
            animationDelay: `${particle.id * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
};

// Enhanced typing indicator with wave effect
const AdvancedTypingIndicator = () => (
  <div className="flex items-center space-x-1">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="w-2 h-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-wave"
        style={{ animationDelay: `${i * 0.15}s` }}
      />
    ))}
    <span className="ml-2 text-xs text-gray-400 animate-pulse">AI is crafting response...</span>
  </div>
);

// Message reactions component
const MessageReactions = ({ messageId, reactions, onReact }) => {
  const emojiList = ['👍', '❤️', '😊', '🤔', '👏', '🔥'];
  
  return (
    <div className="flex items-center gap-1 mt-2 flex-wrap">
      {emojiList.map((emoji) => (
        <button
          key={emoji}
          onClick={() => onReact(messageId, emoji)}
          className={`px-2 py-1 rounded-full text-xs transition-all duration-200 hover:scale-110 ${
            reactions[emoji] > 0 
              ? 'bg-purple-500/20 border border-purple-500/30' 
              : 'bg-gray-700/30 hover:bg-gray-600/30'
          }`}
        >
          {emoji} {reactions[emoji] > 0 && reactions[emoji]}
        </button>
      ))}
    </div>
  );
};

// Code syntax highlighter component
const CodeBlock = ({ code, language }) => (
  <div className="bg-gray-900/50 rounded-lg p-4 my-2 border border-gray-700/30 backdrop-blur-sm">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs text-gray-400">{language}</span>
      <button className="text-xs text-gray-400 hover:text-white transition-colors">
        Copy
      </button>
    </div>
    <pre className="text-sm text-gray-300 overflow-x-auto">
      <code>{code}</code>
    </pre>
  </div>
);

export default function UltraAdvancedChat() {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: '🌟 Welcome to Quantum Chat!. How can I help you today?',
      timestamp: new Date().toISOString(),
      id: Date.now(),
      reactions: {}
    },
  ]);
  const [input, setInput] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState('cosmic');
  const [fontSize, setFontSize] = useState('base');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [messageHistory, setMessageHistory] = useState([]);
  const [isOnline, setIsOnline] = useState(true);
  const [typingSpeed, setTypingSpeed] = useState('normal');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [responseTime, setResponseTime] = useState(null);
  const [bookmarkedMessages, setBookmarkedMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [messageReactions, setMessageReactions] = useState({});
  const [streamingText, setStreamingText] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);

    const [time, setTime] = useState("");
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatContainerRef = useRef(null);
  const fileInputRef = useRef(null);

  // Enhanced auto-scroll with intersection observer
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'nearest'
    });
  }, []);
  
  useEffect(() => { 
    scrollToBottom(); 
  }, [messages, loading, scrollToBottom]);

  // Word count tracker
  useEffect(() => {
    setWordCount(input.trim().split(/\s+/).filter(word => word.length > 0).length);
  }, [input]);

  // Connection status simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.05);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Simulated text streaming effect
  const simulateStreaming = (text) => {
    setIsStreaming(true);
    setStreamingText('');
    let index = 0;
    
    const interval = setInterval(() => {
      if (index < text.length) {
        setStreamingText(prev => prev + text[index]);
        index++;
      } else {
        setIsStreaming(false);
        clearInterval(interval);
      }
    }, 30);
  };

  // Enhanced send message with streaming simulation
  async function sendMessage() {
    if (!input.trim() || loading) return;
    
    const startTime = Date.now();
    const userMessage = {
      role: 'user', 
      content: input.trim(),
      timestamp: new Date().toISOString(),
      id: Date.now(),
      reactions: {}
    };
    
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setMessageHistory(prev => [...prev, userMessage]);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages.filter(m => m.role !== 'system') }),
      });
      
      if (!res.ok) throw new Error('Network response was not ok');
      
      const data = await res.json();
      const endTime = Date.now();
      setResponseTime(endTime - startTime);
      
      const assistantMessage = {
        role: 'assistant', 
        content: data.reply,
        timestamp: new Date().toISOString(),
        id: Date.now() + 1,
        reactions: {},
        responseTime: endTime - startTime
      };
      
      // Simulate streaming for better UX
      simulateStreaming(data.reply);
      
      setTimeout(() => {
        setMessages(prev => [...prev, assistantMessage]);
        setMessageHistory(prev => [...prev, assistantMessage]);
      }, data.reply.length * 30);
      
    } catch (error) {
      const errorMessage = {
        role: 'assistant', 
        content: '⚠️ I apologize, but I\'m experiencing technical difficulties. Please try again in a moment.',
        timestamp: new Date().toISOString(),
        error: true,
        id: Date.now() + 1,
        reactions: {}
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setTimeout(() => {
        setLoading(false);
        inputRef.current?.focus();
      }, 1000);
    }
  }

  // Enhanced keyboard shortcuts
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
    if (e.key === 'Escape') {
      setInput('');
      setShowEmojiPicker(false);
      setShowSearch(false);
    }
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault();
      setShowSearch(true);
    }
  }, [input]);

  // Message reactions handler
  const handleReaction = (messageId, emoji) => {
    setMessageReactions(prev => ({
      ...prev,
      [messageId]: {
        ...prev[messageId],
        [emoji]: (prev[messageId]?.[emoji] || 0) + 1
      }
    }));
  };

  // Copy message with enhanced feedback
  const copyMessage = async (content, index) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  // Bookmark message
  const bookmarkMessage = (messageId) => {
    setBookmarkedMessages(prev => 
      prev.includes(messageId) 
        ? prev.filter(id => id !== messageId)
        : [...prev, messageId]
    );
  };

  // Export enhanced chat
  const exportChat = () => {
    const chatData = {
      messages: messages.filter(m => m.role !== 'system'),
      exportDate: new Date().toISOString(),
      messageCount: messages.length - 1,
      theme,
      settings: { fontSize, typingSpeed }
    };
    
    const blob = new Blob([JSON.stringify(chatData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quantum-chat-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // File upload handler
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Simulate file processing
      const fileMessage = {
        role: 'user',
        content: `📎 Uploaded file: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
        timestamp: new Date().toISOString(),
        id: Date.now(),
        reactions: {},
        isFile: true
      };
      setMessages(prev => [...prev, fileMessage]);
    }
  };

  // Voice recording simulation
  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInput(prev => prev + " [Voice message transcribed]");
      }, 3000);
    }
  };

  // Theme configurations with enhanced effects
  const themeConfigs = {
    cosmic: {
      bg: 'bg-gradient-to-br from-purple-900 via-gray-900 to-black',
      container: 'bg-gray-900/70 backdrop-blur-3xl border-purple-500/30 shadow-purple-500/10',
      header: 'bg-gray-800/40 backdrop-blur-2xl border-purple-500/20',
      message: 'bg-gray-800/30 backdrop-blur-xl border-purple-500/10',
      input: 'bg-gray-800/20 backdrop-blur-xl border-purple-500/30',
      text: 'text-gray-100',
      accent: 'purple'
    },
    midnight: {
      bg: 'bg-gradient-to-br from-blue-900 via-gray-900 to-black',
      container: 'bg-gray-900/80 backdrop-blur-3xl border-blue-500/30 shadow-blue-500/10',
      header: 'bg-gray-800/50 backdrop-blur-2xl border-blue-500/20',
      message: 'bg-gray-800/40 backdrop-blur-xl border-blue-500/10',
      input: 'bg-gray-800/30 backdrop-blur-xl border-blue-500/30',
      text: 'text-gray-100',
      accent: 'blue'
    },
    sunset: {
      bg: 'bg-gradient-to-br from-orange-900 via-red-900 to-purple-900',
      container: 'bg-gray-900/70 backdrop-blur-3xl border-orange-500/30 shadow-orange-500/10',
      header: 'bg-gray-800/40 backdrop-blur-2xl border-orange-500/20',
      message: 'bg-gray-800/30 backdrop-blur-xl border-orange-500/10',
      input: 'bg-gray-800/20 backdrop-blur-xl border-orange-500/30',
      text: 'text-gray-100',
      accent: 'orange'
    },
    neon: {
      bg: 'bg-gradient-to-br from-green-900 via-teal-900 to-black',
      container: 'bg-gray-900/70 backdrop-blur-3xl border-green-500/30 shadow-green-500/10',
      header: 'bg-gray-800/40 backdrop-blur-2xl border-green-500/20',
      message: 'bg-gray-800/30 backdrop-blur-xl border-green-500/10',
      input: 'bg-gray-800/20 backdrop-blur-xl border-green-500/30',
      text: 'text-gray-100',
      accent: 'green'
    }
  };

  const currentTheme = themeConfigs[theme];

  useEffect(() => {
    const update = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${currentTheme.bg} min-h-screen flex justify-center items-center p-4 font-sans relative overflow-hidden transition-all duration-700`}>
      {/* Advanced particle system */}
      <ParticleSystem theme={theme} />
      
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-80 h-80 bg-${currentTheme.accent}-500/10 rounded-full blur-3xl animate-pulse-slow`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000`}></div>
        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-${currentTheme.accent}-500/5 rounded-full blur-3xl animate-spin-ultra-slow`}></div>
      </div>

      <div ref={chatContainerRef} className={`w-full max-w-5xl mx-auto ${currentTheme.container} rounded-3xl shadow-2xl overflow-hidden border-2 backdrop-blur-3xl flex flex-col h-[92vh] relative z-10 transition-all duration-700`}>
        <button
  onClick={() => setOpenSettings(true)}
  className="p-2 rounded-full hover:bg-gray-800 transition"
>
  ⚙️
</button>
<ChatSettingsSlide open={openSettings} setOpen={setOpenSettings} />

        {/* ULTRA ENHANCED HEADER */}
        <div className={`p-6 border-b ${currentTheme.header} flex justify-between items-center ${currentTheme.text} relative group`}>
          <div className="flex items-center gap-4">
            <div className="relative group/logo">
              <SparkleIcon animated={loading} size={32} className="drop-shadow-2xl" />
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-gray-900 transition-all duration-300 ${
                isOnline ? `bg-green-400 shadow-green-400/50 shadow-lg animate-pulse` : 'bg-red-400'
              }`}></div>
              {loading && (
                <div className="absolute -inset-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur animate-spin"></div>
              )}
            </div>
            <div>
              <h1 className="font-bold text-3xl bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-gradient-x">
                Quantum AI
              </h1>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-sm text-gray-400 flex items-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}></span>
                      {isOnline ? 'Connected' : 'Reconnecting...'}
                    </>
                  )}
                </p>
                {responseTime && (
                  <span className="text-xs text-gray-500">
                    ⚡ {responseTime}ms
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-3 hover:bg-gray-700/50 rounded-xl transition-all duration-300 text-gray-400 hover:text-white group/btn relative"
              title="Search (Ctrl+K)"
            >
              🔍
            </button>
            
            <button
              onClick={exportChat}
              className="p-3 hover:bg-gray-700/50 rounded-xl transition-all duration-300 text-gray-400 hover:text-white group/btn relative"
              title="Export chat"
            >
              📤
            </button>
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 hover:bg-gray-700/50 rounded-xl transition-all duration-300 text-gray-400 hover:text-white group/btn relative"
              title="Settings"
            >
              ⚙️
            </button>
          </div>
        </div>

        {/* SEARCH BAR */}
        {showSearch && (
          <div className="p-4 bg-gray-800/30 border-b border-gray-700/30 animate-slide-down">
            <input
              type="text"
              placeholder="Search messages... (Ctrl+K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-700/50 text-white rounded-lg px-4 py-2 text-sm border border-gray-600/50 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all backdrop-blur-sm"
            />
          </div>
        )}

        {/* ULTRA ENHANCED SETTINGS PANEL */}
        {showSettings && (
          <div className="p-6 bg-gray-800/40 border-b border-gray-700/30 backdrop-blur-sm animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
              <div>
                <label className="text-gray-300 block mb-2 font-medium">🎨 Theme</label>
                <select 
                  value={theme} 
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full bg-gray-700/50 text-white rounded-lg px-3 py-2 text-sm border border-gray-600/50 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all backdrop-blur-sm"
                >
                  <option value="cosmic">🌌 Cosmic Purple</option>
                  <option value="midnight">🌙 Midnight Blue</option>
                  <option value="sunset">🌅 Sunset Orange</option>
                  <option value="neon">💚 Neon Green</option>
                </select>
              </div>
              
              <div>
                <label className="text-gray-300 block mb-2 font-medium">📝 Font Size</label>
                <select 
                  value={fontSize} 
                  onChange={(e) => setFontSize(e.target.value)}
                  className="w-full bg-gray-700/50 text-white rounded-lg px-3 py-2 text-sm border border-gray-600/50 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all backdrop-blur-sm"
                >
                  <option value="sm">Small</option>
                  <option value="base">Medium</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra Large</option>
                </select>
              </div>
              
              <div>
                <label className="text-gray-300 block mb-2 font-medium">⚡ Response Speed</label>
                <select 
                  value={typingSpeed} 
                  onChange={(e) => setTypingSpeed(e.target.value)}
                  className="w-full bg-gray-700/50 text-white rounded-lg px-3 py-2 text-sm border border-gray-600/50 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all backdrop-blur-sm"
                >
                  <option value="slow">🚶 Slow</option>
                  
                  <option value="normal">🚶 Normal</option>
                  <option value="fast">🏃 Fast</option>
                  <option value="instant">⚡ Instant</option>
                </select>
              </div>
              
              <div>
                <label className="text-gray-300 block mb-2 font-medium">📊 Stats</label>
                <div className="text-xs text-gray-400 space-y-1">
                  <div>Messages: {messages.length - 1}</div>
                  <div>Bookmarks: {bookmarkedMessages.length}</div>
                <span>Session Time {time}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ULTRA ENHANCED MESSAGES CONTAINER */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent relative">
          {messages.filter(m => m.role !== 'system').map((m, i) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-4 group animate-message-slide-in relative`}>
              {m.role === 'assistant' && (
                <div className="flex-shrink-0 mt-1 relative">
                  <div className="relative group/avatar">
                    <SparkleIcon size={28} className="drop-shadow-lg" />
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur opacity-0 group-hover/avatar:opacity-100 transition-all duration-500"></div>
                    {m.responseTime && (
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover/avatar:opacity-100 transition-all duration-300">
                        {m.responseTime}ms
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              <div className={`max-w-[85%] relative group/message transition-all duration-500 hover:scale-[1.02]`}>
                <div className={`p-5 rounded-2xl text-${fontSize} leading-relaxed shadow-xl transition-all duration-500 hover:shadow-2xl backdrop-blur-xl border ${
                  m.role === 'user'
                    ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-br-md shadow-pink-500/25 border-pink-500/30'
                    : `${currentTheme.message} text-gray-100 rounded-bl-md ${m.error ? 'border-red-500/50 bg-red-900/20' : 'border-gray-700/30'}`
                } ${m.isFile ? 'border-blue-500/50 bg-blue-900/20' : ''}`}>
                  
                  {/* Message content with enhanced formatting */}
                  <div className="whitespace-pre-wrap break-words relative">
                    {m.content.includes('```') ? (
                      // Code block detection and rendering
                      m.content.split('```').map((part, index) => 
                        index % 2 === 0 ? (
                          <span key={index}>{part}</span>
                        ) : (
                          <CodeBlock key={index} code={part.trim()} language="javascript" />
                        )
                      )
                    ) : (
                      m.content
                    )}
                    
                    {/* Streaming effect for AI responses */}
                    {isStreaming && i === messages.length - 1 && m.role === 'assistant' && (
                      <span className="animate-pulse">|</span>
                    )}
                  </div>
                  
                  {/* Enhanced message actions */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10 opacity-0 group-hover/message:opacity-100 transition-all duration-500">
                    <div className="flex items-center gap-3 text-xs opacity-70">
                      <span className="flex items-center gap-1">
                        🕒 {new Date(m.timestamp).toLocaleTimeString()}
                      </span>
                      {m.role === 'assistant' && !m.error && (
                        <span className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></div>
                          AI
                        </span>
                      )}
                      {m.isFile && (
                        <span className="flex items-center gap-1">
                          📎 File
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => copyMessage(m.content, i)}
                        className="p-2 hover:bg-white/10 rounded-lg text-xs flex items-center gap-1 transition-all duration-300 hover:scale-110"
                        title="Copy message"
                      >
                        {copiedIndex === i ? (
                          <span className="text-green-400 flex items-center gap-1">
                            ✅ Copied
                          </span>
                        ) : (
                          <>📋 Copy</>
                        )}
                      </button>
                      
                      <button
                        onClick={() => bookmarkMessage(m.id)}
                        className={`p-2 hover:bg-white/10 rounded-lg text-xs transition-all duration-300 hover:scale-110 ${
                          bookmarkedMessages.includes(m.id) ? 'text-yellow-400' : ''
                        }`}
                        title="Bookmark"
                      >
                        <BookmarkIcon />
                      </button>
                      
                      {m.role === 'assistant' && (
                        <button
                          className="p-2 hover:bg-white/10 rounded-lg text-xs transition-all duration-300 hover:scale-110"
                          title="Regenerate"
                        >
                          <RegenerateIcon />
                        </button>
                      )}
                      
                      <button
                        className="p-2 hover:bg-white/10 rounded-lg text-xs transition-all duration-300 hover:scale-110"
                        title="Share"
                      >
                        <ShareIcon />
                      </button>
                    </div>
                  </div>
                  
                  {/* Message reactions */}
                  <MessageReactions 
                    messageId={m.id}
                    reactions={messageReactions[m.id] || {}}
                    onReact={handleReaction}
                  />
                </div>
                
                {/* Enhanced message tail with glow effect */}
                <div className={`absolute top-0 w-4 h-4 ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-pink-500 to-purple-600 -right-4 clip-path-triangle-right shadow-lg shadow-pink-500/25'
                    : `${currentTheme.message.includes('gray-800') ? 'bg-gray-800/30' : 'bg-gray-800/40'} -left-4 clip-path-triangle-left backdrop-blur-xl`
                }`}></div>
              </div>

              {m.role === 'user' && (
                <div className="flex-shrink-0 mt-1 relative group/user">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold text-black text-sm shadow-xl group-hover/user:scale-110 transition-all duration-300 border-2 border-white/20">
                    <span className="bg-gradient-to-br from-orange-600 to-red-600 bg-clip-text text-transparent">
                      👤
                    </span>
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 opacity-0 group-hover/user:opacity-100 transition-all duration-300 whitespace-nowrap">
                    You
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Ultra enhanced loading indicator */}
          {loading && (
            <div className="flex items-start gap-4 animate-message-slide-in">
              <div className="flex-shrink-0 mt-1">
                <SparkleIcon animated size={28} className="drop-shadow-lg" />
              </div>
              <div className={`flex flex-col space-y-3 p-5 ${currentTheme.message} rounded-2xl rounded-bl-md shadow-xl border border-gray-700/30 backdrop-blur-xl max-w-xs`}>
                <AdvancedTypingIndicator />
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span>Processing your request...</span>
                </div>
                {/* Simulated progress bar */}
                <div className="w-full bg-gray-700/50 rounded-full h-1 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-progress-bar"></div>
                </div>
              </div>
            </div>
          )}

          {/* Streaming text display */}
          {isStreaming && streamingText && (
            <div className="flex items-start gap-4 animate-message-slide-in">
              <div className="flex-shrink-0 mt-1">
                <SparkleIcon size={28} className="drop-shadow-lg animate-pulse" />
              </div>
              <div className={`p-5 ${currentTheme.message} rounded-2xl rounded-bl-md shadow-xl border border-gray-700/30 backdrop-blur-xl max-w-[85%]`}>
                <div className={`text-${fontSize} leading-relaxed text-gray-100`}>
                  {streamingText}<span className="animate-pulse">|</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} className="h-4" />
        </div>

        {/* ULTRA ENHANCED INPUT AREA */}
        <div className={`p-6 border-t ${currentTheme.header} backdrop-blur-xl transition-all duration-500`}>
          {/* Input tools bar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 hover:bg-gray-700/50 rounded-lg transition-all duration-300 text-gray-400 hover:text-white"
                title="Attach file"
              >
                <AttachIcon />
              </button>
              
              <button
                onClick={toggleRecording}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isRecording 
                    ? 'bg-red-500/20 text-red-400 animate-pulse' 
                    : 'hover:bg-gray-700/50 text-gray-400 hover:text-white'
                }`}
                title={isRecording ? 'Stop recording' : 'Voice input'}
              >
                <MicIcon />
              </button>
              
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-2 hover:bg-gray-700/50 rounded-lg transition-all duration-300 text-gray-400 hover:text-white"
                title="Emoji picker"
              >
                <EmojiIcon />
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleFileUpload}
                accept=".txt,.pdf,.doc,.docx,.jpg,.png,.gif"
              />
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              {wordCount > 0 && (
                <span className={`transition-colors duration-300 ${
                  wordCount > 500 ? 'text-red-400' : 
                  wordCount > 300 ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  📝 {wordCount} words
                </span>
              )}
              <span className={`flex items-center gap-1 transition-colors duration-300 ${
                input.length > 1800 ? 'text-red-400' : 
                input.length > 1500 ? 'text-yellow-400' : 'text-green-400'
              }`}>
                📊 {input.length}/2000
              </span>
              <span className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isOnline ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`}></div>
                {isOnline ? '🟢 Online' : '🔴 Offline'}
              </span>
            </div>
          </div>

          {/* Emoji picker */}
          {showEmojiPicker && (
            <div className="mb-4 p-4 bg-gray-800/50 rounded-xl backdrop-blur-sm border border-gray-700/30 animate-slide-up">
              <div className="grid grid-cols-8 gap-2">
                {['😊', '😂', '🤔', '👍', '❤️', '🔥', '⚡', '🌟', '🎉', '💡', '🚀', '💯', '🎯', '✨', '🌈', '🦄'].map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      setInput(prev => prev + emoji);
                      setShowEmojiPicker(false);
                    }}
                    className="p-2 hover:bg-gray-700/50 rounded-lg transition-all duration-200 hover:scale-125 text-lg"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Main input area */}
          <div className="flex items-end gap-4">
            <div className="flex-shrink-0">
              <SparkleIcon className="opacity-60 hover:opacity-100 transition-all duration-300 cursor-pointer hover:scale-110" />
            </div>
            
            <div className={`flex-grow flex items-end ${currentTheme.input} rounded-2xl border-2 backdrop-blur-xl transition-all duration-500 focus-within:border-purple-500/60 focus-within:shadow-2xl focus-within:shadow-purple-500/25 relative overflow-hidden group`}>
              {/* Input glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-purple-500/5 to-blue-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
              
              <textarea
                ref={inputRef}
                className={`flex-grow bg-transparent focus:outline-none text-${fontSize} text-gray-100 placeholder-gray-400 p-5 resize-none min-h-[70px] max-h-40 scrollbar-thin scrollbar-thumb-gray-600 relative z-10`}
                placeholder={isRecording ? "🎤 Recording... Speak now!" : "Ask me anything... (Enter to send, Shift+Enter for new line, Esc to clear, Ctrl+K to search)"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={loading || isRecording}
                rows={1}
                style={{
                  height: 'auto',
                  minHeight: '70px'
                }}
                onInput={(e) => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px';
                }}
              />
              
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim() || isRecording}
                className="m-3 p-4 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl text-white hover:from-pink-600 hover:to-purple-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105 active:scale-95 group/send relative overflow-hidden z-10"
                title="Send message (Enter)"
              >
                <SendIcon className="group-hover/send:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover/send:translate-x-[100%] transition-transform duration-1000"></div>
              </button>
            </div>
          </div>
          
          {/* Enhanced status bar */}
          <div className="flex items-center justify-between mt-4 px-2">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                💡 <span className="hidden sm:inline">Pro tip: Be specific for better responses</span>
              </span>
              {bookmarkedMessages.length > 0 && (
                <span className="flex items-center gap-1">
                  🔖 {bookmarkedMessages.length} bookmarked
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                ⌨️ <kbd className="px-1 py-0.5 bg-gray-700/50 rounded text-xs">Ctrl+K</kbd> to search
              </span>
              <span className="flex items-center gap-1">
                🎯 AI Model: GPT-4 Turbo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced CSS animations and styles */}
      <style jsx>{`
        @keyframes message-slide-in {
          from { 
            opacity: 0; 
            transform: translateY(30px) scale(0.95); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.1; }
          50% { transform: translateY(-30px) rotate(180deg); opacity: 0.3; }
        }
        
        @keyframes wave {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-10px); }
        }
        
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes sparkle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(90deg) scale(1.1); }
          50% { transform: rotate(180deg) scale(1); }
          75% { transform: rotate(270deg) scale(1.1); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        
        @keyframes spin-ultra-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        @keyframes progress-bar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        
        .animate-message-slide-in {
          animation: message-slide-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        .animate-slide-down {
          animation: slide-down 0.4s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.4s ease-out;
        }
        
        .animate-float-particle {
          animation: float-particle linear infinite;
        }
        
        .animate-wave {
          animation: wave 1.4s ease-in-out infinite;
        }
        
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
        
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-spin-ultra-slow {
          animation: spin-ultra-slow 60s linear infinite;
        }
        
        .animate-progress-bar {
          animation: progress-bar 3s ease-in-out infinite;
        }
        
        .clip-path-triangle-right {
          clip-path: polygon(0 0, 100% 50%, 0 100%);
        }
        
        .clip-path-triangle-left {
          clip-path: polygon(100% 0, 0 50%, 100% 100%);
        }
        
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        
        .scrollbar-thumb-gray-600::-webkit-scrollbar-thumb {
          background-color: #4B5563;
          border-radius: 3px;
        }
        
        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }
        
        /* Custom scrollbar for webkit browsers */
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background-color: #6B7280;
        }
        
        /* Smooth scrolling for all elements */
        * {
          scroll-behavior: smooth;
        }
        
        /* Enhanced focus styles */
        button:focus-visible {
          outline: 2px solid #A855F7;
          outline-offset: 2px;
        }
        
        /* Custom selection colors */
        ::selection {
          background-color: #A855F7;
          color: white;
        }
      `}</style>
    </div>
  );
} 
