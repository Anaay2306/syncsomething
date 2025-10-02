import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, Send, X, Bot, User, Minimize2, Maximize2 } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
  typing?: boolean
}

interface AIChatbotProps {
  eventId?: string
}

const AIChatbot: React.FC<AIChatbotProps> = ({ eventId }) => {
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hi ${user?.full_name || 'there'}! 👋 I'm your SyncSphere AI assistant. I can help you with event information, navigation, schedules, and more. What would you like to know?`,
      isBot: true,
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const botResponses = {
    greeting: [
      "Hello! How can I help you today?",
      "Hi there! What information are you looking for?",
      "Welcome! I'm here to assist you with anything you need."
    ],
    schedule: [
      "Here's today's schedule:\n\n🕘 9:00 AM - Opening Keynote (Main Hall)\n🕙 10:30 AM - AI Workshop (Room A)\n🕐 12:00 PM - Networking Lunch (Cafeteria)\n🕑 2:00 PM - Panel Discussion (Main Hall)\n🕕 4:00 PM - Closing Remarks (Main Hall)",
      "The current session is 'AI in Healthcare Workshop' in Room A, starting at 10:30 AM. Next up is the networking lunch at 12:00 PM in the cafeteria."
    ],
    location: [
      "🗺️ Here are the key locations:\n\n📍 Main Hall - Ground floor, main entrance\n📍 Workshop Room A - Second floor, east wing\n📍 Workshop Room B - Second floor, west wing\n📍 Cafeteria - Ground floor, south side\n📍 Registration - Ground floor, main entrance",
      "The Main Hall is on the ground floor near the main entrance. Workshop rooms are on the second floor - Room A in the east wing, Room B in the west wing."
    ],
    speakers: [
      "Today's speakers include:\n\n👨‍💼 Dr. Sarah Johnson - Opening Keynote\n👩‍🔬 Prof. Michael Chen - AI Workshop\n👨‍💻 Emily Davis - Panel Discussion\n\nAll are industry experts with years of experience in their fields.",
      "Dr. Sarah Johnson is giving the opening keynote. She's a renowned expert in digital transformation with over 15 years of experience."
    ],
    networking: [
      "Great question! Here are some networking tips:\n\n🤝 Join the networking lunch at 12:00 PM in the cafeteria\n💬 Use the SyncSphere chat feature to connect with other attendees\n🎯 Visit sponsor booths to learn about new technologies\n⭐ Don't forget to exchange contact information!",
      "The networking lunch is the perfect opportunity to meet other attendees! It's from 12:00-1:00 PM in the cafeteria. You can also use our in-app networking features."
    ],
    points: [
      "You can earn points by:\n\n✅ Checking into sessions (+50 points)\n📝 Providing session feedback (+25 points)\n🏢 Visiting sponsor booths (+10 points each)\n🤝 Networking with other attendees (+5 points)\n⭐ Completing your profile (+100 points)",
      "Your current level is 7 with 2,450 points! You're 550 points away from level 8. Keep attending sessions and providing feedback to level up!"
    ],
    help: [
      "I can help you with:\n\n📅 Event schedules and session times\n🗺️ Venue maps and directions\n👥 Speaker information\n🎯 Networking opportunities\n⭐ Points and gamification\n🆘 Emergency assistance\n\nWhat would you like to know more about?",
      "Need assistance? I'm here to help! You can ask me about schedules, locations, speakers, networking, or anything else related to the event."
    ]
  }

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return botResponses.greeting[Math.floor(Math.random() * botResponses.greeting.length)]
    }
    
    if (message.includes('schedule') || message.includes('agenda') || message.includes('time')) {
      return botResponses.schedule[Math.floor(Math.random() * botResponses.schedule.length)]
    }
    
    if (message.includes('where') || message.includes('location') || message.includes('room') || message.includes('hall')) {
      return botResponses.location[Math.floor(Math.random() * botResponses.location.length)]
    }
    
    if (message.includes('speaker') || message.includes('who is') || message.includes('presenter')) {
      return botResponses.speakers[Math.floor(Math.random() * botResponses.speakers.length)]
    }
    
    if (message.includes('network') || message.includes('meet') || message.includes('connect')) {
      return botResponses.networking[Math.floor(Math.random() * botResponses.networking.length)]
    }
    
    if (message.includes('points') || message.includes('level') || message.includes('badge') || message.includes('earn')) {
      return botResponses.points[Math.floor(Math.random() * botResponses.points.length)]
    }
    
    if (message.includes('help') || message.includes('assist') || message.includes('support')) {
      return botResponses.help[Math.floor(Math.random() * botResponses.help.length)]
    }
    
    // Default responses
    const defaultResponses = [
      "I'm not sure about that specific question, but I can help you with event schedules, locations, speakers, and networking opportunities. What would you like to know?",
      "That's an interesting question! For detailed information, you might want to check with event staff. I can help you with general event information, schedules, and navigation.",
      "I'd be happy to help! Could you be more specific? I can assist with schedules, venue information, speaker details, or networking opportunities."
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000) // Random delay between 1-2 seconds
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-200 z-40"
      >
        <MessageSquare size={24} />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`fixed bottom-6 right-6 bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 ${
        isMinimized ? 'w-80 h-16' : 'w-80 h-96'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot size={16} />
          </div>
          <div>
            <h3 className="font-semibold text-sm">SyncSphere AI</h3>
            <p className="text-xs text-blue-100">Always here to help</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white/80 hover:text-white transition-colors duration-200"
          >
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors duration-200"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto h-64 space-y-3">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isBot ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      {message.isBot ? (
                        <Bot size={12} className="text-blue-600" />
                      ) : (
                        <User size={12} className="text-gray-600" />
                      )}
                    </div>
                    <div className={`rounded-2xl px-3 py-2 text-sm ${
                      message.isBot 
                        ? 'bg-gray-100 text-gray-900' 
                        : 'bg-blue-600 text-white'
                    }`}>
                      <p className="whitespace-pre-line">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isBot ? 'text-gray-500' : 'text-blue-100'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Bot size={12} className="text-blue-600" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-3 py-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about the event..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </motion.div>
  )
}

export default AIChatbot
