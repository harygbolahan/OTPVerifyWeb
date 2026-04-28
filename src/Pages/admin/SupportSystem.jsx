import { useState, useEffect, useRef } from "react";
import {
  Search,
  MessageCircle,
  Clock,
  CheckCircle,
  XCircle,
  User,
  Calendar,
  Send,
  Loader2,
  ChevronRight,
  MoreVertical,
  Filter,
  Plus,
  X,
  ArrowLeft
} from "lucide-react";
import { useAdminLiveChat } from "../../contexts/AdminLiveChatContext";
import { useAuth } from "../../contexts/AuthContext";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";
import { STORAGE_URL } from "../../lib/api";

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

export default function SupportSystem() {
  const { user } = useAuth();
  const toast = useToast();
  const {
    conversations,
    activeConversation,
    setActiveConversation,
    messages,
    fetchingMessages,
    adminReply,
    fetchAdminConversations,
    fetchMessages,
    setIsPollingActive
  } = useAdminLiveChat();
  const { fetchUserById } = useAdmin();

  const [userData, setUserData] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // all, open, closed
  const [replyText, setReplyText] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enable polling only while this page is active
  useEffect(() => {
    setIsPollingActive(true);
    return () => setIsPollingActive(false);
  }, [setIsPollingActive]);

  // Fetch user names for conversations
  useEffect(() => {
    const fetchUserNames = async () => {
      const missingIds = [...new Set(conversations.map(c => c.user_id))]
        .filter(id => id && !userData[id]);
      
      if (missingIds.length === 0) return;

      for (const id of missingIds) {
        const result = await fetchUserById(id);
        if (result.success) {
          setUserData(prev => ({
            ...prev,
            [id]: result.data
          }));
        }
      }
    };

    if (conversations.length > 0) {
      fetchUserNames();
    }
  }, [conversations, fetchUserById, userData]);

  const handleConversationSelect = (conv) => {
    setActiveConversation(conv);
    fetchMessages(conv.id);
  };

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

  const handleSendReply = async () => {
    if ((!replyText.trim() && !selectedImage) || sendingReply || !activeConversation) return;

    setSendingReply(true);
    const textToSend = replyText;
    const imageToSend = selectedImage;

    setReplyText("");
    removeImage();

    const result = await adminReply(textToSend, imageToSend);
    setSendingReply(false);
  };

  const filteredConversations = conversations.filter((conv) => {
    const userName = userData[conv.user_id]?.full_name || "";
    const matchesSearch = 
      conv.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.user_id?.toString().includes(searchTerm) ||
      userName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = 
      activeTab === "all" || 
      (activeTab === "open" && conv.status === "open") ||
      (activeTab === "closed" && conv.status !== "open");

    return matchesSearch && matchesTab;
  }).sort((a, b) => {
    const timeA = new Date(a.last_message_at || a.created_at).getTime();
    const timeB = new Date(b.last_message_at || b.created_at).getTime();
    return timeB - timeA;
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleString([], { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="h-[calc(100dvh-60px)] md:h-[calc(100vh-100px)] bg-gray-50 dark:bg-gray-900 overflow-hidden flex flex-col">
      <div className="hidden md:block p-4 md:p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Support System
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          Real-time customer support chat
        </p>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar - Conversation List */}
        <div className={`w-full md:w-80 lg:w-96 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-col absolute md:relative inset-0 z-10 md:z-auto transition-transform ${activeConversation ? '-translate-x-full md:translate-x-0' : 'translate-x-0'} flex`}>
          {/* Search and Filter */}
          <div className="p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm"
              />
            </div>
            <div className="flex gap-2">
              {["all", "open", "closed"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    activeTab === tab
                      ? "bg-primary-purple text-white"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center">
                <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No conversations found</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => handleConversationSelect(conv)}
                    className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left ${
                      activeConversation?.id === conv.id ? "bg-purple-50 dark:bg-purple-900/10 border-l-4 border-primary-purple" : ""
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold text-gray-900 dark:text-white truncate">
                          {userData[conv.user_id]?.full_name || `User #${conv.user_id}`}
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {formatDate(conv.last_message_at || conv.created_at)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-semibold truncate mb-1">
                        {conv.subject}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                          conv.status === "open" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                        }`}>
                          {conv.status}
                        </span>
                        {conv.unread_count > 0 && (
                          <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                            {conv.unread_count}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Chat Window */}
        <div className={`fixed inset-0 z-50 md:z-auto md:static md:flex-1 bg-white dark:bg-gray-800 flex flex-col transition-transform duration-300 ${!activeConversation ? 'translate-x-full md:translate-x-0' : 'translate-x-0'}`}>
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveConversation(null)}
                    className="md:hidden p-2 -ml-2 mr-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 text-gray-500" />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary-purple" />
                   </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {userData[activeConversation.user_id]?.full_name || `User #${activeConversation.user_id}`}
                    </h3>
                    <p className="text-xs text-gray-500">{activeConversation.subject}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                {messages.map((msg) => {
                  const isUser = msg.sender_type === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? "justify-start" : "justify-end"}`}
                    >
                      <div
                        className={`max-w-[70%] p-3 rounded-2xl shadow-sm ${
                          isUser
                            ? "bg-white dark:bg-gray-800 rounded-tl-none"
                            : "bg-primary-purple text-white rounded-tr-none"
                        }`}
                      >
                        {msg.image && (
                          <img 
                            src={`${STORAGE_URL}/${msg.image}`}
                            alt="attachment" 
                            className="max-w-full rounded-lg mb-2 cursor-pointer hover:opacity-90"
                            onClick={() => window.open(`${STORAGE_URL}/${msg.image}`, '_blank')}
                          />
                        )}
                        {msg.message && <p className="text-sm break-words">{renderMessageContent(msg.message)}</p>}
                        <div
                          className={`text-[10px] mt-1 ${
                            isUser ? "text-gray-500" : "text-white/70"
                          }`}
                        >
                          {formatDate(msg.created_at)}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Reply Area */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                {imagePreview && (
                  <div className="mb-3 relative inline-block">
                    <img src={imagePreview} alt="preview" className="h-20 w-auto rounded-lg border border-gray-200" />
                    <button 
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
                <div className="flex gap-2">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageSelect}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                    disabled={sendingReply}
                  >
                    <Plus className="w-6 h-6" />
                  </button>
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendReply()}
                    placeholder="Type your reply..."
                    className="flex-1 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-purple/20"
                    disabled={sendingReply}
                  />
                  <button
                    onClick={handleSendReply}
                    disabled={(!replyText.trim() && !selectedImage) || sendingReply}
                    className="bg-primary-purple hover:bg-[#7030E0] disabled:opacity-50 text-white p-2 px-6 rounded-xl font-bold flex items-center gap-2 transition-colors"
                  >
                    {sendingReply ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span className="hidden sm:inline">Reply</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Select a conversation
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xs">
                Choose a conversation from the list to view the message history and reply
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
