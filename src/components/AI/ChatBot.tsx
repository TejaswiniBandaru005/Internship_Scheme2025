import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot, User, Lightbulb, BookOpen, Target } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

export default function ChatBot() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting
      const greeting = {
        id: '1',
        text: `Hello ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm your AI Career Assistant. I can help you with:

• Finding the right courses and internships
• Career guidance and skill recommendations  
• PM Scheme internship opportunities
• Understanding your learning path
• Answering questions about vocational training

How can I assist you today?`,
        sender: 'bot' as const,
        timestamp: new Date(),
        suggestions: [
          'Show me PM Scheme internships',
          'Recommend courses for me',
          'What skills are in demand?',
          'Help me choose a career path'
        ]
      };
      setMessages([greeting]);
    }
  }, [isOpen, user?.name]);

  const generateBotResponse = async (userMessage: string): Promise<Message> => {
    // Simulate AI processing delay
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsTyping(false);

    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    let suggestions: string[] = [];

    // AI Response Logic
    if (lowerMessage.includes('pm scheme') || lowerMessage.includes('internship')) {
      response = `🎯 **PM Scheme Internships Available:**

Based on your profile, here are top matches:

**1. Data Analytics Intern** - TCS, Bangalore
• Duration: 6 months • Stipend: ₹15,000/month
• Match Score: 92% - Perfect fit for your Python skills!

**2. Digital Marketing Intern** - Wipro, Pune  
• Duration: 4 months • Stipend: ₹12,000/month
• Match Score: 87% - Aligns with your interests

**3. Web Development Intern** - Infosys, Chennai
• Duration: 5 months • Stipend: ₹14,000/month  
• Match Score: 85% - Great for career growth

Would you like me to show detailed requirements or help you apply?`;
      
      suggestions = ['Show application process', 'Check eligibility', 'Find more internships', 'Skill gap analysis'];
    }
    else if (lowerMessage.includes('course') || lowerMessage.includes('recommend')) {
      response = `📚 **Personalized Course Recommendations:**

Based on your profile analysis:

**🔥 Top Priority:**
• **Data Analytics with Python** (6 months)
  - 94% match with your goals
  - High market demand
  - ₹4-8 LPA expected salary

**💡 Also Consider:**
• **Digital Marketing Specialist** (4 months)
• **Web Development Bootcamp** (8 months)

**Why these courses?** Your background in ${user?.profile?.education || 'technology'} and interest in ${user?.profile?.interests?.[0] || 'data analysis'} make these perfect fits!

Ready to enroll or need more details?`;
      
      suggestions = ['Show course details', 'Check prerequisites', 'Compare courses', 'Find scholarships'];
    }
    else if (lowerMessage.includes('skill') || lowerMessage.includes('demand')) {
      response = `📈 **Current Skill Market Trends:**

**🚀 High Demand Skills (2024):**
1. **Data Science & AI** - 95% demand growth
2. **Cybersecurity** - 88% demand growth  
3. **Cloud Computing** - 92% demand growth
4. **Digital Marketing** - 85% demand growth

**💰 Salary Insights:**
• Data Scientists: ₹8-15 LPA
• Cybersecurity: ₹6-12 LPA
• Cloud Engineers: ₹7-14 LPA

**Your Skill Gap Analysis:**
Based on your profile, focus on: Python, Machine Learning, SQL

Want a personalized learning roadmap?`;
      
      suggestions = ['Create learning roadmap', 'Show salary trends', 'Find skill courses', 'Career guidance'];
    }
    else if (lowerMessage.includes('career') || lowerMessage.includes('path')) {
      response = `🎯 **Your Personalized Career Roadmap:**

**Current Status:** ${user?.profile?.education || 'Student'}
**Goal:** ${user?.profile?.careerGoals || 'Technology Career'}

**📍 Phase 1 (Next 3 months):**
• Complete Data Analytics course
• Build 2-3 projects
• Apply for PM Scheme internships

**📍 Phase 2 (3-6 months):**  
• Gain internship experience
• Earn industry certifications
• Network with professionals

**📍 Phase 3 (6-12 months):**
• Apply for full-time roles
• Expected salary: ₹4-8 LPA
• Career growth opportunities

This path has 89% success rate for similar profiles!`;
      
      suggestions = ['Modify roadmap', 'Find mentors', 'Track progress', 'Explore alternatives'];
    }
    else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      response = `🤝 **I'm here to help! Here's what I can do:**

**🎓 Academic Guidance:**
• Course recommendations
• Skill gap analysis  
• Learning path creation

**💼 Career Support:**
• Internship matching
• Job market insights
• Salary negotiations

**🏛️ Government Schemes:**
• PM Scheme internships
• Scholarship information
• Policy updates

**📱 Platform Features:**
• Progress tracking
• Certification guidance
• Mentor connections

What specific area would you like help with?`;
      
      suggestions = ['Course guidance', 'Internship help', 'Skill development', 'Career planning'];
    }
    else {
      response = `I understand you're asking about "${userMessage}". 

Let me help you with that! Based on your query, I can provide information about:

• **Courses & Training Programs** - Find the right fit for your goals
• **PM Scheme Internships** - Government-backed opportunities  
• **Career Guidance** - Personalized roadmaps and advice
• **Skill Development** - Market-relevant capabilities

Could you be more specific about what you'd like to know? I'm here to provide detailed, personalized guidance!`;
      
      suggestions = ['Show available courses', 'Find internships', 'Career advice', 'Skill recommendations'];
    }

    return {
      id: Date.now().toString(),
      text: response,
      sender: 'bot',
      timestamp: new Date(),
      suggestions
    };
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Generate bot response
    const botResponse = await generateBotResponse(messageText);
    setMessages(prev => [...prev, botResponse]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 z-50"
      >
        <MessageCircle className="h-6 w-6" />
        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
          AI
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-4 rounded-t-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="bg-white bg-opacity-20 p-2 rounded-full mr-3">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold">AI Career Assistant</h3>
              <p className="text-xs opacity-90">Always here to help</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
              <div className={`flex items-start space-x-2 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`p-2 rounded-full ${message.sender === 'user' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                  {message.sender === 'user' ? (
                    <User className="h-4 w-4 text-blue-600" />
                  ) : (
                    <Bot className="h-4 w-4 text-gray-600" />
                  )}
                </div>
                <div className={`p-3 rounded-2xl ${
                  message.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-md' 
                    : 'bg-gray-100 text-gray-900 rounded-bl-md'
                }`}>
                  <div className="text-sm whitespace-pre-line">{message.text}</div>
                  <div className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
              
              {/* Suggestions */}
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="mt-2 space-y-1">
                  {message.suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSendMessage(suggestion)}
                      className="block w-full text-left text-xs bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-2">
              <div className="bg-gray-100 p-2 rounded-full">
                <Bot className="h-4 w-4 text-gray-600" />
              </div>
              <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-md">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about careers, courses, internships..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim()}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}