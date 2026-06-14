import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, ArrowLeft, Send, Plus, Loader2, ChevronRight, Clock } from 'lucide-react';
import { useLiveChat } from '../../contexts/LiveChatContext';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { STORAGE_URL } from '../../lib/api';

// ─── Helpers ──────────────────────────────────────────────────────────────────


function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleString([], { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

function renderMessageContent(text) {
  if (!text) return null;
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, i) => {
    if (part.match(urlRegex)) {
      const href = part.startsWith('http') ? part : `https://${part}`;
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-2 hover:opacity-80 transition-opacity"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

// ─── Screens ──────────────────────────────────────────────────────────────────

function ConversationListScreen({ onNewChat, onSelectConversation }) {
  const { conversations, fetchConversations } = useLiveChat();

  useEffect(() => { fetchConversations(); }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-border">
        <p className="text-xs text-muted-foreground mt-0.5">We usually reply within a few minutes.</p>
      </div>

      {/* New Conversation Button */}
      <div className="px-4 py-3">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
        >
          <Plus className="w-4 h-4" />
          New Conversation
        </button>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-center px-4">
            <MessageCircle className="w-10 h-10 text-muted-foreground/40 mb-2" />
            <p className="text-sm text-muted-foreground">No conversations yet.</p>
            <p className="text-xs text-muted-foreground/70 mt-1">Start a new one above!</p>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {[...conversations].sort((a, b) => {
              const timeA = new Date(a.last_message_at || a.created_at).getTime();
              const timeB = new Date(b.last_message_at || b.created_at).getTime();
              return timeB - timeA;
            }).map((conv) => (
              <li key={conv.id}>
                <button
                  onClick={() => onSelectConversation(conv)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors text-left"
                >
                  {/* Avatar */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm"
                    style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
                  >
                    {conv.subject?.charAt(0)?.toUpperCase() || 'S'}
                  </div>
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground truncate">{conv.subject}</p>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(conv.last_message_at || conv.created_at)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                        conv.status === 'open'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                      }`}>
                        {conv.status}
                      </span>
                      {Number(conv.unread_count || conv.unread || conv.unread_messages_count || 0) > 0 && (
                        <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                          {Number(conv.unread_count || conv.unread || conv.unread_messages_count || 0)}
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function NewChatScreen({ onBack, onCreated }) {
  const [subject, setSubject] = useState('');
  const { startConversation, loading } = useLiveChat();
  const toast = useToast();

  const handleStart = async () => {
    const trimmed = subject.trim();
    if (!trimmed) {
      toast.warning('Please enter a subject.');
      return;
    }
    const conv = await startConversation(trimmed);
    if (conv) {
      toast.success('Conversation started!');
      onCreated(conv);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-border flex items-center gap-3">
        <button onClick={onBack} className="p-1 rounded-lg hover:bg-accent transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h3 className="text-sm font-semibold text-foreground">New Conversation</h3>
          <p className="text-xs text-muted-foreground">Describe your issue briefly</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 p-4">
        <div>
          <label className="block text-xs font-semibold text-foreground mb-1.5">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            placeholder="e.g. OTP not received"
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
            autoFocus
          />
        </div>

        <button
          onClick={handleStart}
          disabled={loading || !subject.trim()}
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Start Conversation
        </button>
      </div>
    </div>
  );
}

function MessageScreen({ conversation, onBack }) {
  const { user } = useAuth();
  const { messages, fetchMessages, sendMessage, fetchingMessages } = useLiveChat();
  const toast = useToast();
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const bottomRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (conversation?.id) fetchMessages(conversation.id);
  }, [conversation?.id]);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image must be less than 5MB');
        return;
      }
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed && !selectedImage) return;
    if (sending) return;

    setSending(true);
    const textToSend = trimmed;
    const imageToSend = selectedImage;
    
    setInput('');
    removeImage();

    await sendMessage(textToSend, imageToSend);
    setSending(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center gap-3">
        <button onClick={onBack} className="p-1 rounded-lg hover:bg-accent transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{conversation?.subject}</p>
          <p className="text-xs text-green-500 font-medium">{conversation?.status === 'open' ? '● Online' : 'Closed'}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 py-3 flex flex-col gap-2">
        {fetchingMessages && messages.length === 0 ? (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageCircle className="w-10 h-10 text-muted-foreground/30 mb-2" />
            <p className="text-sm text-muted-foreground">No messages yet.</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Send a message to get started!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.sender_type === 'user';
            return (
              <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm shadow-sm ${
                    isUser
                      ? 'rounded-br-sm text-white'
                      : 'rounded-bl-sm bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                  }`}
                  style={isUser ? { background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' } : {}}
                >
                  {msg.image && (
                    <img 
                      src={`${STORAGE_URL}/${msg.image}`}
                      alt="attachment" 
                      className="max-w-full rounded-lg mb-2 cursor-pointer hover:opacity-90"
                      onClick={() => window.open(`${STORAGE_URL}/${msg.image}`, '_blank')}
                      onLoad={scrollToBottom}
                    />
                  )}
                  {msg.message && <p className="leading-relaxed wrap-break-word">{renderMessageContent(msg.message)}</p>}
                  <p className={`text-[10px] mt-1 text-right ${isUser ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
                    {formatDate(msg.created_at)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <div className="px-3 py-2 border-t border-border bg-accent/30 relative">
          <div className="relative inline-block">
            <img src={imagePreview} alt="preview" className="h-20 w-auto rounded-lg border border-border" />
            <button 
              onClick={removeImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-lg"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-3 py-3 border-t border-border flex items-center gap-2">
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={handleImageSelect}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-muted-foreground hover:bg-accent rounded-lg transition-colors"
          disabled={sending}
        >
          <Plus className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 rounded-xl border border-border bg-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
          disabled={sending}
        />
        <button
          onClick={handleSend}
          disabled={(!input.trim() && !selectedImage) || sending}
          className="p-2.5 rounded-xl text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
          aria-label="Send message"
        >
          {sending
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <Send className="w-4 h-4" />
          }
        </button>
      </div>
    </div>
  );
}

// ─── Main Widget ──────────────────────────────────────────────────────────────

export default function LiveChatWidget() {
  const { isAuthenticated } = useAuth();
  const {
    isChatOpen, toggleChat,
    activeConversation, setActiveConversation,
    fetchMessages, conversations
  } = useLiveChat();

  const totalUnread = conversations?.reduce((sum, conv) => sum + Number(conv.unread_count || conv.unread || conv.unread_messages_count || 0), 0) || 0;

  // screen: 'list' | 'new' | 'messages'
  const [screen, setScreen] = useState('list');
  const panelRef = useRef(null);

  // Sync: when a conversation is selected go to messages screen
  useEffect(() => {
    if (activeConversation) setScreen('messages');
  }, [activeConversation?.id]);

  const closeTimeoutRef = useRef(null);

  // Reset to list when chat closes
  useEffect(() => {
    if (!isChatOpen) {
      closeTimeoutRef.current = setTimeout(() => {
        setScreen('list');
        setActiveConversation(null);
      }, 300);
    } else {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    }
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [isChatOpen]);

  const handleSelectConversation = (conv) => {
    setActiveConversation(conv);
    fetchMessages(conv.id);
    setScreen('messages');
  };

  const handleConversationCreated = (conv) => {
    setActiveConversation(conv);
    setScreen('messages');
  };

  const handleBackFromMessages = () => {
    setActiveConversation(null);
    setScreen('list');
  };

  // Don't render if not authenticated
  if (!isAuthenticated) return null;

  return (
    <div 
      ref={panelRef} 
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end pointer-events-none"
    >
      {/* Chat Panel */}
      <div
        className={`
          fixed inset-0 z-60 sm:absolute sm:inset-auto sm:bottom-full sm:right-0 sm:mb-4
          w-full sm:w-96 h-dvh sm:h-[650px] sm:max-h-[calc(100dvh-160px)]
          bg-card sm:border border-border sm:rounded-2xl shadow-2xl
          flex flex-col overflow-hidden
          transition-all duration-300 ease-in-out sm:origin-bottom-right
          ${isChatOpen
            ? 'opacity-100 translate-y-0 sm:scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-8 sm:translate-y-0 sm:scale-90 pointer-events-none'
          }
        `}
      >
        {/* Panel Top Bar */}
        <div
          className="flex items-center justify-between px-4 py-3 shrink-0"
          style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Live Support</p>
              <p className="text-[10px] text-white/75">We're here to help</p>
            </div>
          </div>
          <button
            onClick={toggleChat}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
            aria-label="Close chat"
          >
            <X className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Screen Content */}
        <div className="flex-1 min-h-0">
          {screen === 'list' && (
            <ConversationListScreen
              onNewChat={() => setScreen('new')}
              onSelectConversation={handleSelectConversation}
            />
          )}
          {screen === 'new' && (
            <NewChatScreen
              onBack={() => setScreen('list')}
              onCreated={handleConversationCreated}
            />
          )}
          {screen === 'messages' && activeConversation && (
            <MessageScreen
              conversation={conversations.find(c => c.id === activeConversation.id) || activeConversation}
              onBack={handleBackFromMessages}
            />
          )}
        </div>
      </div>

      {/* FAB Toggle Button */}
      <button
        onClick={toggleChat}
        className={`
          relative w-14 h-14 rounded-full shadow-xl text-white flex items-center justify-center
          transition-all duration-300 hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-primary/30
          pointer-events-auto
          ${isChatOpen ? 'rotate-90' : 'rotate-0'}
        `}
        style={{ background: 'linear-gradient(135deg, var(--site-color-primary), var(--site-color-secondary))' }}
        aria-label={isChatOpen ? 'Close live chat' : 'Open live chat'}
      >
        {isChatOpen
          ? <X className="w-6 h-6" />
          : <MessageCircle className="w-6 h-6" />
        }
        {totalUnread > 0 && !isChatOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold border-2 border-background">
            {totalUnread > 99 ? '99+' : totalUnread}
          </span>
        )}
      </button>
    </div>
  );
}
