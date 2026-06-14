import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { apiClient, APIError } from '../lib/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const AdminLiveChatContext = createContext(null);

export const useAdminLiveChat = () => {
  const context = useContext(AdminLiveChatContext);
  if (!context) {
    throw new Error('useAdminLiveChat must be used within AdminLiveChatProvider');
  }
  return context;
};

export const AdminLiveChatProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();
  
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingMessages, setFetchingMessages] = useState(false);
  const [isPollingActive, setIsPollingActive] = useState(false);
  
  // Fetch all conversations for admin
  const fetchAdminConversations = useCallback(async () => {
    try {
      const response = await apiClient.get('/support/admin/conversations');
      setConversations(response);
    } catch (error) {
      console.error('Failed to fetch admin conversations:', error);
    }
  }, []);

  // Fetch messages for a specific conversation
  const fetchMessages = useCallback(async (conversationId, silent = false) => {
    if (!conversationId) return;
    if (!silent) setFetchingMessages(true);
    try {
      const response = await apiClient.get(`/support/messages/${conversationId}`);
      setMessages(response);
      
      // If there are unread messages from user, mark them as read
      const hasUnreadUserMessages = response.some(m => m.sender_type === 'user' && !m.read_at);
      if (hasUnreadUserMessages) {
        markAsRead(conversationId);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      if (!silent) setFetchingMessages(false);
    }
  }, []);

  // Admin reply to a conversation
  const adminReply = async (messageText, imageFile = null) => {
    if (!activeConversation?.id || !user?.id) return null;
    try {
      let response;
      if (imageFile) {
        const formData = new FormData();
        formData.append('conversation_id', activeConversation.id);
        formData.append('admin_id', user.id);
        formData.append('message', messageText || '');
        formData.append('image', imageFile);

        response = await apiClient.post('/support/admin/reply', formData);
      } else {
        response = await apiClient.post('/support/admin/reply', {
          conversation_id: activeConversation.id,
          admin_id: user.id,
          message: messageText
        });
      }
      
      // Optimistically add message to state
      // Handle wrapped response if necessary
      const newMessage = response.message && typeof response.message === 'object' ? response.message : response;
      setMessages(prev => [...prev, newMessage]);
      return newMessage;
    } catch (error) {
      toast.error('Failed to send reply');
      return null;
    }
  };

  // Mark messages as read
  const markAsRead = async (conversationId) => {
    try {
      await apiClient.post('/support/read', { conversation_id: conversationId });
      // Optimistically clear unread counts in local state
      setConversations(prev => prev.map(c => 
        c.id === conversationId 
          ? { ...c, unread_count: 0, unread: 0, unread_messages_count: 0 } 
          : c
      ));
    } catch (error) {
      console.error('Failed to mark messages as read:', error);
    }
  };

  // Polling logic
  useEffect(() => {
    let convTimer;
    let msgTimer;
    let isMounted = true;

    const pollConversations = async () => {
      if (!isMounted || !isAuthenticated || !isPollingActive) return;
      await fetchAdminConversations();
      if (isMounted && isAuthenticated && isPollingActive) {
        convTimer = setTimeout(pollConversations, 5000);
      }
    };

    const pollMessages = async () => {
      if (!isMounted || !isAuthenticated || !isPollingActive || !activeConversation?.id) return;
      await fetchMessages(activeConversation.id, true);
      if (isMounted && isAuthenticated && isPollingActive && activeConversation?.id) {
        msgTimer = setTimeout(pollMessages, 5000);
      }
    };

    if (isAuthenticated && isPollingActive) {
      // Fetch immediately on activation
      fetchAdminConversations();
      if (activeConversation?.id) fetchMessages(activeConversation.id, true);

      // Schedule subsequent polls
      convTimer = setTimeout(pollConversations, 5000);
      if (activeConversation?.id) {
        msgTimer = setTimeout(pollMessages, 5000);
      }
    }

    return () => {
      isMounted = false;
      if (convTimer) clearTimeout(convTimer);
      if (msgTimer) clearTimeout(msgTimer);
    };
  }, [isAuthenticated, isPollingActive, activeConversation?.id, fetchAdminConversations, fetchMessages]);

  // Initial load (only when not on the Support page yet)
  useEffect(() => {
    if (isAuthenticated && !isPollingActive) {
      fetchAdminConversations();
    }
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  const value = {
    conversations,
    activeConversation,
    setActiveConversation,
    messages,
    loading,
    fetchingMessages,
    isPollingActive,
    setIsPollingActive,
    fetchAdminConversations,
    fetchMessages,
    adminReply,
    markAsRead
  };

  return (
    <AdminLiveChatContext.Provider value={value}>
      {children}
    </AdminLiveChatContext.Provider>
  );
};
