import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { apiClient, APIError } from '../lib/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const LiveChatContext = createContext(null);

export const useLiveChat = () => {
  const context = useContext(LiveChatContext);
  if (!context) {
    throw new Error('useLiveChat must be used within LiveChatProvider');
  }
  return context;
};

export const LiveChatProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const pollingRef = useRef(null);

  // Fetch all conversations for the current user
  const fetchConversations = useCallback(async () => {
    if (!user?.id) return;
    try {
      const response = await apiClient.get(`/support/conversations/${user.id}`);
      setConversations(response);
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
    }
  }, [user?.id]);

  // Fetch messages for a specific conversation
  const fetchMessages = useCallback(async (conversationId, silent = false) => {
    if (!conversationId) return;
    if (!silent) setFetchingMessages(true);
    try {
      const response = await apiClient.get(`/support/messages/${conversationId}`);
      setMessages(response);
      
      // If there are unread messages from admin, mark them as read
      const hasUnreadAdminMessages = response.some(m => m.sender_type === 'admin' && !m.read_at);
      if (hasUnreadAdminMessages) {
        markAsRead(conversationId);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      if (!silent) setFetchingMessages(false);
    }
  }, []);

  // Start a new conversation
  const startConversation = async (subject) => {
    if (!user?.id) return null;
    setLoading(true);
    try {
      const response = await apiClient.post('/support/conversation', {
        user_id: user.id,
        subject: subject
      });
      
      await fetchConversations();
      setActiveConversation(response);
      setMessages([]);
      return response;
    } catch (error) {
      toast.error('Failed to start conversation');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Send a message
  const sendMessage = async (messageText, imageFile = null) => {
    if (!activeConversation?.id || !user?.id) return null;
    try {
      let response;
      if (imageFile) {
        const formData = new FormData();
        formData.append('conversation_id', activeConversation.id);
        formData.append('sender_id', user.id);
        formData.append('sender_type', 'user');
        formData.append('message', messageText || '');
        formData.append('image', imageFile);

        response = await apiClient.post('/support/message', formData);
      } else {
        response = await apiClient.post('/support/message', {
          conversation_id: activeConversation.id,
          sender_id: user.id,
          sender_type: 'user',
          message: messageText
        });
      }
      
      // Optimistically add message to state
      const newMessage = response.message && typeof response.message === 'object' ? response.message : response;
      setMessages(prev => [...prev, newMessage]);
      return newMessage;
    } catch (error) {
      toast.error('Failed to send message');
      return null;
    }
  };

  // Mark messages as read
  const markAsRead = async (conversationId) => {
    try {
      await apiClient.post('/support/read', { conversation_id: conversationId });
    } catch (error) {
      console.error('Failed to mark messages as read:', error);
    }
  };

  // Polling for conversation list and messages
  useEffect(() => {
    let convInterval;
    let msgInterval;

    if (isAuthenticated && user?.id && isChatOpen) {
      // Poll conversation list every 5 seconds
      convInterval = setInterval(() => {
        fetchConversations();
      }, 5000);

      // Poll active conversation messages every 5 seconds if chat is open
      if (activeConversation?.id) {
        msgInterval = setInterval(() => {
          fetchMessages(activeConversation.id, true);
        }, 5000);
      }
    }

    return () => {
      if (convInterval) clearInterval(convInterval);
      if (msgInterval) clearInterval(msgInterval);
    };
  }, [isAuthenticated, user?.id, isChatOpen, activeConversation?.id, fetchConversations, fetchMessages]);

  // Initial load
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      fetchConversations();
    } else {
      setConversations([]);
      setActiveConversation(null);
      setMessages([]);
    }
  }, [isAuthenticated, user?.id, fetchConversations]);

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const value = {
    conversations,
    activeConversation,
    setActiveConversation,
    messages,
    loading,
    fetchingMessages,
    isChatOpen,
    setIsChatOpen,
    toggleChat,
    startConversation,
    sendMessage,
    fetchConversations,
    fetchMessages
  };

  return (
    <LiveChatContext.Provider value={value}>
      {children}
    </LiveChatContext.Provider>
  );
};
