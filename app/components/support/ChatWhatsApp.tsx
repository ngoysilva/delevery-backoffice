'use client'

import React, { useState } from 'react'
import { Search, Phone, Video, MoreVertical, Paperclip, Mic, Send, Check, CheckCheck } from 'lucide-react'
import { IoIosSend } from 'react-icons/io'

interface Message {
  id: number
  text: string
  time: string
  sender: 'user' | 'contact'
  read?: boolean
}

interface Chat {
  id: number
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread?: number
  role?: string
}

interface Contact {
  id: number
  name: string
  avatar: string
  initials?: string
  description: string
}

const ChatWhatsApp = () => {
  const [selectedChat, setSelectedChat] = useState<number>(1)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState<'chats' | 'contacts'>('chats')

  const chats: Chat[] = [
    {
      id: 1,
      name: 'Gavin Griffith',
      avatar: '',
      lastMessage: 'I will purchase it for sure.👍',
      time: 'Feb 4',
      role: 'Frontend Developer'
    },
    {
      id: 2,
      name: 'Harriet McBride',
      avatar: '',
      lastMessage: 'If it takes long you can mail me at my...',
      time: 'Feb 3'
    }
  ]

  const contacts: Contact[] = [
    { id: 1, name: 'Gavin Griffith', avatar: '', description: 'Cake pie jelly jelly beans. Marzipan lemon...' },
    { id: 2, name: 'Harriet McBride', avatar: '', description: 'Toffee caramels jelly-o tart gummi bears c...' },
    { id: 3, name: 'Danny Conner', avatar: '', initials: 'DC', description: 'Soufflé soufflé caramels sweet roll. Jelly lo...' },
    { id: 4, name: 'Janie West', avatar: '', initials: 'JW', description: 'Chupa chups candy canes chocolate bar m...' },
    { id: 5, name: 'Bryan Murray', avatar: '', description: 'Cake pie jelly jelly beans. Marzipan lemon...' },
    { id: 6, name: 'Albert Underwood', avatar: '', description: 'Toffee caramels jelly-o tart gummi bears c...' },
    { id: 7, name: 'Adele Ross', avatar: '', initials: 'AR', description: 'Biscuit powder oat cake donut brownie ice ...' },
    { id: 8, name: 'Mark Berry', avatar: '', description: 'Bear claw ice cream lollipop gingerbread c...' }
  ]

  const messages: Message[] = [
    {
      id: 1,
      text: 'Hey John, I am looking for the best admin template. Could you please help me to find it out?',
      time: '9:45 AM',
      sender: 'contact'
    },
    {
      id: 2,
      text: 'It should use nice Framework.',
      time: '9:45 AM',
      sender: 'contact'
    },
    {
      id: 3,
      text: 'Absolutely!',
      time: '9:45 AM',
      sender: 'user',
      read: true
    },
    {
      id: 4,
      text: 'Our admin is the responsive admin template.!',
      time: '9:46 AM',
      sender: 'user',
      read: true
    },
    {
      id: 5,
      text: 'Looks clean and fresh UI. 😃',
      time: '9:46 AM',
      sender: 'contact'
    },
    {
      id: 6,
      text: "It's perfect for my next project.",
      time: '9:46 AM',
      sender: 'contact'
    },
    {
      id: 7,
      text: 'How can I purchase it?',
      time: '9:46 AM',
      sender: 'contact'
    },
    {
      id: 8,
      text: 'Thanks, From our official site 😊',
      time: '9:46 AM',
      sender: 'user',
      read: true
    },
    {
      id: 9,
      text: 'I will purchase it for sure. 👍',
      time: '11:51 AM',
      sender: 'contact'
    }
  ]

  const currentChat = chats.find(chat => chat.id === selectedChat)

  const handleSend = () => {
    if (message.trim()) {
      // Handle send message
      setMessage('')
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* User Profile */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('chats')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'chats'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Chats
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'contacts'
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Contacts
          </button>
        </div>

        {/* Chat/Contact List */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'chats' ? (
            <div>
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition-colors ${
                    selectedChat === chat.id
                      ? 'bg-indigo-50 border-l-4 border-primary'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-primary flex items-center text-[0.6rem] justify-center text-white font-semibold flex-shrink-0">
                    {chat.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-[0.8rem] text-gray-900 truncate">{chat.name}</h3>
                      <span className="text-[0.5rem] text-primary bg-indigo-100 px-2 py-1 rounded">{chat.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center gap-3 p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${
                    contact.initials 
                      ? contact.initials === 'DC' ? 'bg-yellow-400' : contact.initials === 'JW' ? 'bg-green-300' : 'bg-yellow-200'
                      : 'bg-gradient-to-br from-green-400 to-green-600'
                  }`}>
                    {contact.initials || contact.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">{contact.name}</h3>
                    <p className="text-sm text-gray-500 truncate">{contact.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold">
                {currentChat?.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{currentChat?.name}</h2>
                {currentChat?.role && (
                  <p className="text-sm text-gray-500">{currentChat.role}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M0 0h20L0 20z\'/%3E%3C/g%3E%3C/svg%3E")' }}>
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((msg, index) => {
              const showTime = index === 0 || messages[index - 1].time !== msg.time || messages[index - 1].sender !== msg.sender
              
              return (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-xl ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {msg.sender === 'contact' && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                        {currentChat?.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <div
                        className={`rounded-lg px-4 py-2 ${
                          msg.sender === 'user'
                            ? 'bg-indigo-600 text-white rounded-tr-none'
                            : 'bg-white text-gray-900 rounded-tl-none shadow-sm'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                      </div>
                      {showTime && (
                        <div className={`flex items-center gap-1 mt-1 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <span className="text-xs text-gray-500">{msg.time}</span>
                          {msg.sender === 'user' && (
                            <span className="text-green-500">
                              {msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    {msg.sender === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                        JD
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-3">
            <button className="text-gray-500 hover:text-gray-700 transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <button className="text-gray-500 hover:text-gray-700 transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message"
              className="flex-1 px-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSend}
              className="bg-primary text-white py-2 px-3 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <IoIosSend className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatWhatsApp
