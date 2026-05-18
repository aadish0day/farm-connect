import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Message, Profile } from '../lib/supabase';
import { Send, User, Search, ArrowLeft } from 'lucide-react';

export default function Messages() {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [contacts, setContacts] = useState<Profile[]>([]);
  const [selectedContact, setSelectedContact] = useState<Profile | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchContacts();
    fetchMessages();
  }, [profile]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchContacts = async () => {
    const { data } = await supabase.from('profiles').select('*');
    if (data) {
      // Filter out self and only show relevant roles
      const otherContacts = data.filter((c: Profile) => c.id !== profile?.id);
      setContacts(otherContacts);
      if (otherContacts.length > 0 && !selectedContact) {
        setSelectedContact(otherContacts[0]);
      }
    }
  };

  const fetchMessages = async () => {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: true });
    
    if (data) {
      setMessages(data);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedContact || !profile) return;

    const messageData = {
      id: Math.random().toString(36).substr(2, 9),
      sender_id: profile.id,
      receiver_id: selectedContact.id,
      content: newMessage,
      created_at: new Date().toISOString(),
    };

    const { error } = await supabase.from('messages').insert(messageData);

    if (!error) {
      setMessages([...messages, messageData as Message]);
      setNewMessage('');
    }
  };

  const filteredMessages = messages.filter(m => 
    (m.sender_id === profile?.id && m.receiver_id === selectedContact?.id) ||
    (m.sender_id === selectedContact?.id && m.receiver_id === profile?.id)
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl h-[80vh] bg-white rounded-2xl shadow-xl overflow-hidden flex">
        
        {/* Contacts Sidebar */}
        <div className="w-1/3 border-r border-gray-100 flex flex-col">
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search contacts..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.map(contact => (
              <button
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${selectedContact?.id === contact.id ? 'bg-green-50' : ''}`}
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <User className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-800">{contact.full_name}</p>
                  <p className="text-xs text-gray-500 capitalize">{contact.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-white">
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{selectedContact.full_name}</h3>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span className="text-xs text-gray-500 italic">Online</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {filteredMessages.map((m) => (
                  <div 
                    key={m.id} 
                    className={`flex ${m.sender_id === profile?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] p-4 rounded-2xl ${
                      m.sender_id === profile?.id 
                        ? 'bg-green-600 text-white rounded-tr-none' 
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}>
                      <p className="text-sm">{m.content}</p>
                      <span className={`text-[10px] mt-1 block ${m.sender_id === profile?.id ? 'text-green-100' : 'text-gray-400'}`}>
                        {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 bg-gray-50">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-green-600 text-white p-2 rounded-xl hover:bg-green-700 transition-colors shadow-lg"
                  >
                    <Send className="w-6 h-6" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Send className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>Select a contact to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
