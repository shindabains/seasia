"use client"
import { useChat } from '@/contexts/ChatContext';
import {getPublicImageUrl} from '@/lib/utils/image-url';
import {
  AlertCircle,
  Bell,
  CheckCircle,
  CheckCircle2,
  CheckSquare,
  Menu,
  MessageCircle,
  Mic,
  Paperclip,
  Pin,
  Plus,
  Search,
  Send,
  Smile,
  Sparkles,
  Square,
  Trash2,
  Users,
  X
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';

// Helper function to safely extract string values from metadata
function getMetadataString(metadata: unknown, key: string): string | null {
  if (!metadata || typeof metadata !== 'object') return null;
  const value = (metadata as Record<string, unknown>)[key];
  return typeof value === 'string' ? value : null;
}

export default function ChatMessenger() {
  const { data: session } = useSession();
  const {
    conversations,
    currentConversation,
    messages,
    loading,
    sending,
    selectConversation,
    clearConversation,
    sendMessage,
    createConversation,
    fetchConversations
  } = useChat();

  const [isOpen, setIsOpen] = useState(false);
  const [showConversations, setShowConversations] = useState(true);
  const [messageInput, setMessageInput] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);
  const [showUsersList, setShowUsersList] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [availableUsers, setAvailableUsers] = useState<Array<{ id: string; name: string; email: string; role?: string }>>([]);
  const [chatUsers, setChatUsers] = useState<Array<{ id: string; name: string; email: string; role?: string }>>([]);
  const [searchUsers, setSearchUsers] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [pinnedConversationIds, setPinnedConversationIds] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showNewMessageToast, setShowNewMessageToast] = useState(false);
  const [hasNewAlert, setHasNewAlert] = useState(false);
  const [latestIncomingMessage, setLatestIncomingMessage] = useState<{
    conversationId: string;
    content: string;
    senderName: string;
    createdAt: Date | string;
  } | null>(null);
  const unreadCountRef = useRef<number | null>(null);
  const [locallyClearedUnread, setLocallyClearedUnread] = useState<Record<string, number>>({});
  const [selectedMessageIds, setSelectedMessageIds] = useState<Set<string>>(new Set());
  const [showMessageOptions, setShowMessageOptions] = useState(false);
  const [highlightedConversationIds, setHighlightedConversationIds] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const goBackToChats = () => {
    clearConversation();
    setShowUsersList(false);
    setShowConversations(true);
    setShowNewChat(false);
    setSelectedMessageIds(new Set());
    setShowMessageOptions(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowMessageOptions(false);
      }
    };

    if (showMessageOptions) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
    return undefined;
  }, [showMessageOptions]);

  // Toggle message selection
  const toggleMessageSelection = (messageId: string) => {
    setSelectedMessageIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(messageId)) {
        newSet.delete(messageId);
      } else {
        newSet.add(messageId);
      }
      return newSet;
    });
  };

  // Select all messages
  const selectAllMessages = () => {
    setSelectedMessageIds(new Set(messages.map(msg => msg.id)));
  };

  // Deselect all messages
  const deselectAllMessages = () => {
    setSelectedMessageIds(new Set());
  };

  // Delete selected messages
  const handleDeleteSelectedMessages = async () => {
    if (selectedMessageIds.size === 0 || !currentConversation) return;

    if (!confirm(`Are you sure you want to delete ${selectedMessageIds.size} message(s)?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      const messageIdsArray = Array.from(selectedMessageIds);
      const response = await fetch(
        `/api/admin/chat/messages?conversationId=${currentConversation.id}&messageIds=${messageIdsArray.join(',')}`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      );

      if (response.ok) {
        // Refresh messages by re-selecting the conversation
        await selectConversation(currentConversation.id);
        // Refresh conversations list to update last message
        await fetchConversations();
        setSelectedMessageIds(new Set());
        setShowMessageOptions(false);
      } else {
        alert('Failed to delete messages');
      }
    } catch (error) {
      console.error('Error deleting messages:', error);
      alert('Failed to delete messages');
    } finally {
      setIsDeleting(false);
    }
  };

  // Clear all messages
  const handleClearAllMessages = async () => {
    if (!currentConversation) return;

    if (!confirm('Are you sure you want to clear all messages in this conversation? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(
        `/api/admin/chat/messages?conversationId=${currentConversation.id}&clearAll=true`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      );

      if (response.ok) {
        // Refresh messages by re-selecting the conversation
        await selectConversation(currentConversation.id);
        // Refresh conversations list to update last message
        await fetchConversations();
        setSelectedMessageIds(new Set());
        setShowMessageOptions(false);
      } else {
        alert('Failed to clear messages');
      }
    } catch (error) {
      console.error('Error clearing messages:', error);
      alert('Failed to clear messages');
    } finally {
      setIsDeleting(false);
    }
  };

  // Toggle highlight conversation
  const toggleHighlightConversation = () => {
    if (!currentConversation) return;
    setHighlightedConversationIds(prev =>
      prev.includes(currentConversation.id)
        ? prev.filter(id => id !== currentConversation.id)
        : [...prev, currentConversation.id]
    );
    setShowMessageOptions(false);
  };

  const isCurrentHighlighted = currentConversation
    ? highlightedConversationIds.includes(currentConversation.id)
    : false;

  // Fetch available users for new chat
  useEffect(() => {
    if (showNewChat) {
      fetch('/api/admin/users?limit=1000', { credentials: 'include' })
        .then(res => res.json())
        .then(data => {
          if (data.success && Array.isArray(data.users)) {
            const users = data.users
              .filter((u: { id?: string }) => u.id !== session?.user?.id)
              .map((u: { id?: string; name?: string; email?: string; role?: string }) => ({
                id: u.id,
                name: u.name || u.email || 'Unknown',
                email: u.email || '',
                role: u.role || ''
              }));
            setAvailableUsers(users);
          }
        })
        .catch(err => console.error('Error fetching users:', err));
    }
  }, [showNewChat, session]);

  // Fetch chat users (Admin and Editors by default)
  useEffect(() => {
    if (showUsersList) {
      setLoadingUsers(true);
      // Fetch Admin and Editor users from dedicated chat endpoint
      fetch('/api/admin/chat/users?roles=Admin,Editor', { credentials: 'include' })
        .then(res => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then(data => {
          if (data.success && Array.isArray(data.users)) {
            setChatUsers(data.users);
          } else {
            console.error('Invalid response format:', data);
            setChatUsers([]);
          }
        })
        .catch(err => {
          console.error('Error fetching chat users:', err);
          setChatUsers([]);
        })
        .finally(() => setLoadingUsers(false));
    }
  }, [showUsersList, session]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && currentConversation && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, currentConversation]);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || sending) return;

    await sendMessage(messageInput);
    setMessageInput('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const uploadAndSendFile = async (file: File) => {
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/media/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!res.ok) {
        console.error('Failed to upload file');
        return;
      }

      const data = await res.json();
      const fileUrl: string | undefined = data?.fileUrl;

      if (!fileUrl) return;

      // Send only the file URL as the message; renderer will detect and preview.
      await sendMessage(fileUrl);
    } catch (error) {
      console.error('Error uploading file from chat:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await uploadAndSendFile(file);
    // Reset input so same file can be selected again if needed
    event.target.value = '';
  };

  const handleMicClick = async () => {
    // If user has typed text, we just send it instead of recording
    if (messageInput.trim()) {
      await handleSendMessage();
      return;
    }

    if (isRecording) {
      // Stop recording - onstop handler will upload
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = event => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        try {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          const file = new File([blob], `voice-${Date.now()}.webm`, { type: 'audio/webm' });
          await uploadAndSendFile(file);
        } catch (error) {
          console.error('Error handling recorded audio:', error);
        } finally {
          stream.getTracks().forEach(track => track.stop());
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const renderMessageContent = (text: string) => {
    // Match:
    // - absolute URLs (http/https)
    // - www. URLs
    // - app-relative URLs starting with / (e.g. /uploads/blogs/...)
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+|\/[^\s]+)/gi;

    // Collect all URLs
    const urls = (text.match(urlRegex) || []) as string[];

    // Determine which of those URLs are images (by extension)
    const imageUrls = urls
      .filter((url) => {
        const clean = url.split('?')[0].toLowerCase();
        return /\.(png|jpe?g|gif|webp|svg)$/.test(clean);
      })
      // Ensure we only keep distinct URLs
      .filter((url, index, self) => self.indexOf(url) === index);

    // Build segments for text/link rendering without relying on regex.test state
    const segments: { value: string; isUrl: boolean }[] = [];
    let lastIndex = 0;
    text.replace(urlRegex, (match, _m1, offset) => {
      if (offset > lastIndex) {
        segments.push({ value: text.slice(lastIndex, offset), isUrl: false });
      }
      segments.push({ value: match, isUrl: true });
      lastIndex = offset + match.length;
      return match;
    });
    if (lastIndex < text.length) {
      segments.push({ value: text.slice(lastIndex), isUrl: false });
    }

    return (
      <div className="space-y-1 text-sm">
        {/* Show image previews on top when present */}
        {imageUrls.length > 0 && (
          <div className="space-y-2 pb-1">
            {imageUrls.map((url, idx) => {
              let href = url;
              if (href.startsWith('www.')) {
                href = `https://${href}`;
              } else if (!href.startsWith('http') && !href.startsWith('/')) {
                href = `https://${href}`;
              }
              return (
                <a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={href}
                    alt="Sent image"
                    className="max-h-56 w-full rounded-xl border border-sky-100 bg-slate-100 object-cover mb-1"
                    onError={e => {
                      // Hide broken preview but keep link text
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </a>
              );
            })}
          </div>
        )}

        {/* Text and links (including the URL) shown below */}
        <p>
          {segments.map((seg, index) => {
            if (!seg.isUrl) {
              return <span key={index}>{seg.value}</span>;
            }

            let href = seg.value;
            if (href.startsWith('www.')) {
              href = `https://${href}`;
            } else if (!href.startsWith('http') && !href.startsWith('/')) {
              href = `https://${href}`;
            }

            const isImage = imageUrls.includes(seg.value);

            return (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`break-all ${isImage ? 'text-sky-600/80 underline' : 'text-sky-600 underline'}`}
              >
                {seg.value}
              </a>
            );
          })}
        </p>
      </div>
    );
  };

  const handleStartNewChat = async () => {
    if (selectedUserIds.length === 0) return;

    const conversation = await createConversation(selectedUserIds);
    if (conversation) {
      await selectConversation(conversation.id);
      setShowNewChat(false);
      setSelectedUserIds([]);
      setSearchUsers('');
    }
  };

  const handleStartChatWithUser = async (userId: string) => {
    // Check if conversation already exists
    const existingConv = conversations.find(
      conv => !conv.isGroup && conv.otherParticipant?.id === userId
    );

    if (existingConv) {
      await selectConversation(existingConv.id);
      setShowUsersList(false);
      setShowConversations(false);
    } else {
      const conversation = await createConversation([userId]);
      if (conversation) {
        await selectConversation(conversation.id);
        setShowUsersList(false);
        setShowConversations(false);
      }
    }
  };

  const formatTime = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDateHeader = (date: Date | string) => {
    const d = new Date(date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (messageDate.getTime() === today.getTime()) {
      return 'Today';
    } else if (messageDate.getTime() === yesterday.getTime()) {
      return 'Yesterday';
    } else {
      return d.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  };

  const parseTaskNotification = (content: string, metadata?: { actionType?: string; type?: string; reason?: string; taskTitle?: string; comment?: string }) => {
    // Extract action type and reason from content or metadata
    let actionType = metadata?.actionType || metadata?.type || '';
    let reason = metadata?.reason || '';
    const taskName = metadata?.taskTitle || '';
    const comment = metadata?.comment || '';

    // If not in metadata, parse from content
    if (!actionType) {
      if (content.includes('Rework requested') || content.includes('rework requested')) {
        actionType = 'Rework requested';
      } else if (content.includes('rejected') || content.includes('Rejected')) {
        actionType = 'Post rejected';
      } else if (content.includes('assigned') || content.includes('Assigned')) {
        actionType = 'Task assigned';
      } else if (content.includes('approved') || content.includes('Approved')) {
        actionType = 'Post approved';
      } else if (content.includes('published') || content.includes('Published')) {
        actionType = 'Post published';
      } else if (content.includes('publish request') || content.includes('Publish request')) {
        actionType = 'Publish request submitted';
      } else {
        // Fallback: use first part of message as action
        actionType = content.split('.')[0] || content;
      }
    }

    // If reason not in metadata, try to extract from content
    if (!reason && !comment) {
      const reasonMatch = content.match(/Reason:\s*(.+?)(?:\.|$)/i);
      reason = reasonMatch ? reasonMatch[1].trim() : '';
    }

    return { actionType, reason: reason || comment, taskName };
  };

  const getTaskStatusColor = (status: string) => {
    if (!status) return 'bg-slate-50/60 text-slate-500 border-slate-200/60';

    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'rework_requested':
        return 'bg-amber-50/70 text-amber-700 border-amber-200/60';
      case 'rejected':
        return 'bg-red-50/70 text-red-700 border-red-200/60';
      case 'approved':
        return 'bg-emerald-50/70 text-emerald-700 border-emerald-200/60';
      case 'published':
        return 'bg-blue-50/70 text-blue-700 border-blue-200/60';
      case 'assigned':
      case 'assign_editor':
        return 'bg-violet-50/70 text-violet-700 border-violet-200/60';
      case 'pending':
        return 'bg-yellow-50/70 text-yellow-700 border-yellow-200/60';
      case 'in_progress':
        return 'bg-indigo-50/70 text-indigo-700 border-indigo-200/60';
      default:
        return 'bg-slate-50/60 text-slate-500 border-slate-200/60';
    }
  };

  const formatTaskStatus = (status: string) => {
    if (!status) return '';
    return status.split('_').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  // Group messages by date
  const groupedMessages = useMemo(() => {
    if (!messages.length) return [];

    const groups: Array<{ date: string; messages: typeof messages }> = [];
    let currentGroup: typeof messages = [];
    let currentDate: string | null = null;

    messages.forEach((msg, index) => {
      const msgDate = formatDateHeader(msg.createdAt);

      if (msgDate !== currentDate) {
        // Save previous group if it exists
        if (currentGroup.length > 0 && currentDate) {
          groups.push({ date: currentDate, messages: currentGroup });
        }
        // Start new group
        currentDate = msgDate;
        currentGroup = [msg];
      } else {
        currentGroup.push(msg);
      }

      // Add last group
      if (index === messages.length - 1 && currentDate) {
        groups.push({ date: currentDate, messages: currentGroup });
      }
    });

    return groups;
  }, [messages]);

  const getMessageIcon = (messageType: string) => {
    switch (messageType) {
      case 'task_notification':
        return <Bell className="h-4 w-4 text-blue-500" />;
      case 'system':
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const filteredUsers = availableUsers.filter(user =>
    user.name.toLowerCase().includes(searchUsers.toLowerCase()) ||
    user.email.toLowerCase().includes(searchUsers.toLowerCase())
  );

  const filteredChatUsers = chatUsers.filter(user =>
    user.name.toLowerCase().includes(searchUsers.toLowerCase()) ||
    user.email.toLowerCase().includes(searchUsers.toLowerCase())
  );

  const sortedConversations = useMemo(() => {
    if (!conversations?.length) return [];
    return [...conversations].sort((a, b) => {
      const aPinned = pinnedConversationIds.includes(a.id);
      const bPinned = pinnedConversationIds.includes(b.id);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
      return 0;
    });
  }, [conversations, pinnedConversationIds]);

  const isCurrentPinned = currentConversation
    ? pinnedConversationIds.includes(currentConversation.id)
    : false;

  const togglePinCurrentConversation = () => {
    if (!currentConversation) return;
    setPinnedConversationIds(prev =>
      prev.includes(currentConversation.id)
        ? prev.filter(id => id !== currentConversation.id)
        : [...prev, currentConversation.id]
    );
  };

  // Effective unread count:
  // - subtract locally cleared unread per conversation (when user opens a chat)
  // - hide unread of the currently open conversation while it's being viewed
  const totalUnreadCount = useMemo(() => {
    if (!conversations?.length) return 0;

    const perConversation = conversations.map(conv => {
      const raw = conv.unreadCount ?? 0;
      const cleared = locallyClearedUnread[conv.id] ?? 0;
      const effective = raw - cleared;
      return effective > 0 ? effective : 0;
    });

    let total = perConversation.reduce((sum, n) => sum + n, 0);

    // When a conversation is currently open, hide its unread count from the badge
    if (currentConversation && isOpen) {
      const currentIdx = conversations.findIndex(c => c.id === currentConversation.id);
      if (currentIdx !== -1) {
        const currentRaw = conversations[currentIdx].unreadCount ?? 0;
        const currentCleared = locallyClearedUnread[currentConversation.id] ?? 0;
        const currentEffective = Math.max(currentRaw - currentCleared, 0);
        total -= currentEffective;
      }
    }

    return total > 0 ? total : 0;
  }, [conversations, currentConversation, isOpen, locallyClearedUnread]);

  // Detect new unread messages across conversations (even when chat window is closed)
  useEffect(() => {
    if (!session?.user?.id) {
      return undefined;
    }

    // Initialize reference on first run
    if (unreadCountRef.current === null) {
      unreadCountRef.current = totalUnreadCount;
      return undefined;
    }

    // Only trigger when total unread count increases (new incoming message)
    if (totalUnreadCount > unreadCountRef.current) {
      const unreadConversations = conversations
        .filter(conv => conv.unreadCount > 0 && conv.lastMessage)
        .sort((a, b) => {
          const aTime = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
          const bTime = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
          return bTime - aTime; // newest first
        });

      const latestConv = unreadConversations[0];
      if (latestConv) {
        const senderLabel = latestConv.isGroup
          ? (latestConv.groupName || 'Group')
          : (latestConv.otherParticipant?.name || 'User');

        setLatestIncomingMessage({
          conversationId: latestConv.id,
          content: latestConv.lastMessage || '',
          senderName: senderLabel,
          createdAt: latestConv.lastMessageAt || new Date().toISOString()
        });

        setShowNewMessageToast(true);
        setHasNewAlert(true);

        // Check if this is a post-related notification and dispatch event
        // Check both task_notification and system messages with post metadata
        if (messages.length > 0) {
          const latestMessage = messages[messages.length - 1];
          const hasPostMetadata = latestMessage.metadata?.postId || latestMessage.metadata?.postType || latestMessage.relatedTaskId;
          const isPostRelated = (latestMessage.messageType === 'task_notification' || latestMessage.messageType === 'system') && hasPostMetadata;
          
          if (isPostRelated) {
            // Dispatch custom event for post-related notification
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('postNotificationReceived', {
                detail: {
                  messageId: latestMessage.id,
                  postId: latestMessage.metadata?.postId || latestMessage.relatedTaskId,
                  postType: latestMessage.metadata?.postType || latestMessage.metadata?.taskType,
                  taskStatus: latestMessage.metadata?.taskStatus,
                  notificationType: latestMessage.metadata?.notificationType,
                  actionType: latestMessage.metadata?.actionType
                }
              }));
            }
          }
        }

        // Auto-hide toast after 10 seconds
        const toastTimer = setTimeout(() => {
          setShowNewMessageToast(false);
        }, 10000);

        // Auto-clear alert (bell + highlight) after 5 seconds
        const alertTimer = setTimeout(() => {
          setHasNewAlert(false);
        }, 5000);

        return () => {
          clearTimeout(toastTimer);
          clearTimeout(alertTimer);
        };
      }
    }

    unreadCountRef.current = totalUnreadCount;
    return undefined;
  }, [conversations, totalUnreadCount, session, messages]);

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => {
          const next = !isOpen;
          setIsOpen(next);
          if (next) {
            // Clear alert state when user opens the messenger
            setHasNewAlert(false);
            setShowNewMessageToast(false);
          }
        }}
        className={`fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group backdrop-blur-md ${hasNewAlert
          ? 'bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 animate-pulse'
          : 'bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600'
          }`}
        aria-label="Open chat"
      >
        {hasNewAlert ? (
          <Bell className="h-6 w-6 animate-bounce" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
        {totalUnreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-semibold">
            {totalUnreadCount > 9 ? '9+' : totalUnreadCount}
          </span>
        )}
      </button>

      {/* Floating latest-message toast above chat icon */}
      {!isOpen && showNewMessageToast && latestIncomingMessage && (
        <div className="fixed bottom-24 right-6 z-50 max-w-xs rounded-2xl bg-slate-900 text-white shadow-2xl border border-amber-400/60 px-4 py-3 animate-slide-up">
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <Bell className="h-5 w-5 text-amber-300 animate-ping-slow" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-amber-200 mb-0.5">
                New message from {latestIncomingMessage.senderName || 'User'}
              </p>
              <p className="text-xs text-slate-100 line-clamp-3">
                {latestIncomingMessage.content}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewMessageToast(false)}
              className="ml-1 text-slate-300 hover:text-white text-xs"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.25)] border border-white/30 bg-white/70 backdrop-blur-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-sky-500 via-sky-600 to-blue-700/90 text-white px-4 py-3 flex items-center justify-between border-b border-white/30 backdrop-blur-xl">
            <div className="flex items-center gap-2 truncate">
              <MessageCircle className="h-5 w-5" />
              <h3 className="font-semibold text-sm">Messages</h3>
              {totalUnreadCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">
                  {totalUnreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {currentConversation ? (
                <>
                  {/* Close chat widget */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 hover:bg-sky-700/80 rounded-full transition-colors bg-white/10"
                    title="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setShowUsersList(true);
                      setShowNewChat(false);
                      setShowConversations(false);
                    }}
                    className="p-1.5 hover:bg-sky-700/80 rounded-full transition-colors bg-white/10"
                    title="Chat with users"
                  >
                    <Users className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowNewChat(true)}
                    className="p-1.5 hover:bg-sky-700/80 rounded-full transition-colors bg-white/10"
                    title="New chat"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 hover:bg-sky-700/80 rounded-full transition-colors bg-white/10"
                    title="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Users List - Admin and Editors */}
            {showUsersList && !showNewChat && (
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="px-3 py-2 border-b border-white/40 bg-white/80 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => {
                        setShowUsersList(false);
                        setShowConversations(true);
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <h4 className="font-semibold text-gray-900 text-sm">Chat with users</h4>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchUsers}
                      onChange={e => setSearchUsers(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto bg-sky-50/40">
                  {loadingUsers ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
                    </div>
                  ) : filteredChatUsers.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm">No users found</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {filteredChatUsers.map(user => {
                        // Check if user already has a conversation
                        const existingConv = conversations.find(
                          conv => !conv.isGroup && conv.otherParticipant?.id === user.id
                        );

                        return (
                          <button
                            key={user.id}
                            onClick={() => handleStartChatWithUser(user.id)}
                            className="w-full p-3 hover:bg-gray-50 transition-colors text-left"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-sm text-gray-900 truncate">
                                    {user.name}
                                  </p>
                                  {user.role && (
                                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${user.role === 'Admin'
                                      ? 'bg-purple-100 text-purple-700'
                                      : 'bg-emerald-50 text-emerald-700'
                                      }`}>
                                      {user.role}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-gray-500 truncate mt-0.5">
                                  {user.email}
                                </p>
                              </div>
                              {existingConv ? (
                                <div className="flex flex-col items-end">
                                  <span className="text-xs text-blue-600 font-medium">
                                    Chat
                                  </span>
                                  {existingConv.unreadCount > 0 && (
                                    <span className="bg-emerald-500 text-white text-xs px-1.5 py-0.5 rounded-full mt-1">
                                      {existingConv.unreadCount}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <MessageCircle className="h-5 w-5 text-gray-400" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Conversations List (home screen) */}
            {showConversations && !showNewChat && !showUsersList && (
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="px-3 py-2 border-b border-gray-200 bg-white">
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => {
                        setShowUsersList(true);
                        setShowConversations(false);
                      }}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                      title="Browse users to chat with"
                    >
                      <Users className="h-4 w-4" />
                      <span>Browse Users</span>
                    </button>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search conversations..."
                      className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {conversations.length === 0 ? (
                    <div className="p-6 text-center text-gray-500 bg-sky-50/60 h-full">
                      <MessageCircle className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm">No conversations yet</p>
                      <button
                        onClick={() => setShowNewChat(true)}
                        className="mt-3 text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                      >
                        Start a new conversation
                      </button>
                    </div>
                  ) : (
                    sortedConversations
                      // Show only conversations that actually have at least one message
                      .filter(conv => !!conv.lastMessage)
                      .map(conv => {
                        const isHighlighted = highlightedConversationIds.includes(conv.id);
                        return (
                          <button
                            key={conv.id}
                            onClick={() => {
                              // Mark this conversation's current unread as cleared locally,
                              // so once opened and read it won't contribute to the bell count any more.
                              const rawUnread = conv.unreadCount ?? 0;
                              if (rawUnread > 0) {
                                setLocallyClearedUnread(prev => {
                                  const alreadyCleared = prev[conv.id] ?? 0;
                                  // Cap cleared value at current raw unread to avoid negatives
                                  const newCleared = Math.max(alreadyCleared, rawUnread);
                                  return { ...prev, [conv.id]: newCleared };
                                });
                              }
                              // If this is the conversation that triggered the toast, clear the toast/alert
                              if (latestIncomingMessage?.conversationId === conv.id) {
                                setShowNewMessageToast(false);
                                setHasNewAlert(false);
                              }
                              selectConversation(conv.id);
                              setShowConversations(false);
                              setShowUsersList(false);
                            }}
                            className={`w-full p-3 border-b transition-colors text-left ${isHighlighted
                              ? 'bg-gradient-to-r from-amber-50/80 via-yellow-50/80 to-amber-50/80 border-amber-200/60 hover:from-amber-100/80 hover:via-yellow-100/80 hover:to-amber-100/80'
                              : 'border-gray-100 hover:bg-gray-50'
                              }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${isHighlighted
                                    ? 'bg-amber-200'
                                    : 'bg-blue-100'
                                    }`}>
                                    {isHighlighted ? (
                                      <Sparkles className="h-5 w-5 text-amber-700" />
                                    ) : (
                                      <Users className="h-5 w-5 text-emerald-600" />
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className={`font-medium text-sm truncate ${isHighlighted
                                      ? 'text-amber-900'
                                      : 'text-gray-900'
                                      }`}>
                                      {conv.isGroup
                                        ? conv.groupName || 'Group Chat'
                                        : conv.otherParticipant?.name || 'Unknown'}
                                    </p>
                                    {conv.lastMessage && (
                                      <p className={`text-xs truncate mt-0.5 ${isHighlighted
                                        ? 'text-amber-700'
                                        : 'text-gray-500'
                                        }`}>
                                        {conv.lastMessage}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-col items-end gap-1 ml-2">
                                {conv.lastMessageAt && (
                                  <span className="text-xs text-gray-400">
                                    {formatTime(conv.lastMessageAt)}
                                  </span>
                                )}
                                {(() => {
                                  const raw = conv.unreadCount ?? 0;
                                  const cleared = locallyClearedUnread[conv.id] ?? 0;
                                  const effective = Math.max(raw - cleared, 0);
                                  if (!effective) return null;
                                  return (
                                    <span className="bg-emerald-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                                      {effective}
                                    </span>
                                  );
                                })()}
                              </div>
                            </div>
                          </button>
                        );
                      })
                  )}
                </div>
              </div>
            )}

            {/* New Chat Form */}
            {showNewChat && !showUsersList && (
              <div className="flex-1 flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-white">
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => {
                        setShowNewChat(false);
                        setSelectedUserIds([]);
                        setSearchUsers('');
                        setShowConversations(true);
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <h4 className="font-semibold text-gray-900">New Conversation</h4>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchUsers}
                      onChange={e => setSearchUsers(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-3">
                  {filteredUsers.map(user => (
                    <button
                      key={user.id}
                      onClick={() => {
                        if (selectedUserIds.includes(user.id)) {
                          setSelectedUserIds(prev => prev.filter(id => id !== user.id));
                        } else {
                          setSelectedUserIds(prev => [...prev, user.id]);
                        }
                      }}
                      className="w-full p-2 rounded-md hover:bg-gray-50 flex items-center gap-2 mb-1"
                    >
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Users className="h-4 w-4 text-emerald-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      {selectedUserIds.includes(user.id) && (
                        <CheckCircle2 className="h-5 w-5 text-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-200">
                  <button
                    onClick={handleStartNewChat}
                    disabled={selectedUserIds.length === 0}
                    className="w-full bg-emerald-500 text-white py-2 px-4 rounded-md hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    Start Chat
                  </button>
                </div>
              </div>
            )}

            {/* Chat Messages */}
            {currentConversation && !showNewChat && !showUsersList && (
              <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className={`relative z-20 px-3 py-2 border-b border-white/40 backdrop-blur-md transition-colors ${isCurrentHighlighted
                  ? 'bg-gradient-to-r from-amber-50/90 via-yellow-50/90 to-amber-50/90 border-amber-200/60'
                  : 'bg-white/80'
                  }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <button
                        type="button"
                        onClick={goBackToChats}
                        className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                        title="Back to chats"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0 ${isCurrentHighlighted
                        ? 'bg-amber-200'
                        : 'bg-sky-100'
                        }`}>
                        <Users className={`h-4 w-4 ${isCurrentHighlighted
                          ? 'text-amber-700'
                          : 'text-sky-600'
                          }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium text-sm truncate ${isCurrentHighlighted
                          ? 'text-amber-900'
                          : 'text-gray-900'
                          }`}>
                          {currentConversation.isGroup
                            ? currentConversation.groupName || 'Group Chat'
                            : currentConversation.otherParticipant?.name || 'Unknown'}
                        </p>
                        <p className={`text-xs truncate ${isCurrentHighlighted
                          ? 'text-amber-700'
                          : 'text-gray-500'
                          }`}>
                          {currentConversation.otherParticipant?.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 relative">
                      {/* Hamburger Menu */}
                      <div className="relative" ref={dropdownRef}>
                        <button
                          type="button"
                          onClick={() => setShowMessageOptions(!showMessageOptions)}
                          className="p-1.5 rounded-full border text-sky-600 transition-colors bg-white/80 border-slate-200 hover:bg-sky-50"
                          title="Options"
                        >
                          <Menu className="h-3.5 w-3.5" />
                        </button>
                        {/* Dropdown Menu */}
                        {showMessageOptions && (
                          <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 py-1">
                            <button
                              type="button"
                              onClick={toggleHighlightConversation}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-gray-700"
                            >
                              <Sparkles className={`h-4 w-4 ${isCurrentHighlighted ? 'text-amber-500' : 'text-gray-400'}`} />
                              <span>{isCurrentHighlighted ? 'Unhighlight Chat' : 'Highlight Chat'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={handleClearAllMessages}
                              disabled={isDeleting || messages.length === 0}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                              <span>Clear All Messages</span>
                            </button>
                            <button
                              type="button"
                              onClick={handleDeleteSelectedMessages}
                              disabled={isDeleting || selectedMessageIds.size === 0}
                              className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                              <span>Delete Selected ({selectedMessageIds.size})</span>
                            </button>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={togglePinCurrentConversation}
                        className={`p-1.5 rounded-full border text-sky-600 transition-colors ${isCurrentPinned
                          ? 'bg-sky-100 border-sky-300'
                          : 'bg-white/80 border-slate-200 hover:bg-sky-50'
                          }`}
                        title={isCurrentPinned ? 'Unpin chat' : 'Pin chat'}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Selection Toolbar */}
                {selectedMessageIds.size > 0 && (
                  <div className="px-3 py-2 border-b border-gray-200 bg-blue-50/80 backdrop-blur-md flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={selectedMessageIds.size === messages.length ? deselectAllMessages : selectAllMessages}
                        className="p-1.5 rounded hover:bg-blue-100 text-blue-600 transition-colors"
                        title={selectedMessageIds.size === messages.length ? 'Deselect all' : 'Select all'}
                      >
                        {selectedMessageIds.size === messages.length ? (
                          <CheckSquare className="h-4 w-4" />
                        ) : (
                          <Square className="h-4 w-4" />
                        )}
                      </button>
                      <span className="text-sm font-medium text-gray-700">
                        {selectedMessageIds.size} message{selectedMessageIds.size !== 1 ? 's' : ''} selected
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDeleteSelectedMessages}
                        disabled={isDeleting}
                        className="px-3 py-1.5 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                      <button
                        type="button"
                        onClick={deselectAllMessages}
                        className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {/* Messages */}
                <div className="relative z-0 flex-1 overflow-y-auto p-3 space-y-3 bg-gradient-to-b from-sky-50/70 via-slate-50/80 to-sky-100/70">
                  {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                      {/* Animated Loading Messages */}
                      <div className="space-y-4 w-full max-w-md">
                        {/* Loading message bubbles */}
                        <div className="flex items-start gap-2 animate-slide-up">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-200 to-sky-300 animate-pulse flex-shrink-0"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-sky-100 rounded-lg w-3/4 animate-pulse"></div>
                            <div className="h-4 bg-sky-100 rounded-lg w-1/2 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 justify-end animate-slide-up" style={{ animationDelay: '0.3s' }}>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-sky-200 rounded-lg w-2/3 ml-auto animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                            <div className="h-4 bg-sky-200 rounded-lg w-1/3 ml-auto animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                          </div>
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 animate-pulse flex-shrink-0"></div>
                        </div>
                        <div className="flex items-start gap-2 animate-slide-up" style={{ animationDelay: '0.6s' }}>
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-200 to-sky-300 animate-pulse flex-shrink-0"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-sky-100 rounded-lg w-4/5 animate-pulse" style={{ animationDelay: '0.7s' }}></div>
                          </div>
                        </div>
                      </div>
                      {/* Loading indicator */}
                      <div className="mt-8 flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="h-2 w-2 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                      <p className="text-xs text-sky-500 mt-4 animate-pulse">Loading messages...</p>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                      {/* Animated No Messages Found */}
                      <div className="relative">
                        <div className="rounded-full bg-white/70 backdrop-blur-md shadow-lg p-6 mb-4 animate-bounce-slow">
                          <MessageCircle className="h-12 w-12 text-sky-400 animate-pulse" />
                        </div>
                        {/* Floating particles animation */}
                        <div className="absolute -top-2 -left-2 w-3 h-3 bg-sky-300 rounded-full opacity-60 animate-float" style={{ animationDelay: '0s' }}></div>
                        <div className="absolute -top-4 -right-2 w-2 h-2 bg-blue-300 rounded-full opacity-60 animate-float" style={{ animationDelay: '0.5s' }}></div>
                        <div className="absolute -bottom-2 -left-4 w-2.5 h-2.5 bg-sky-200 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }}></div>
                        <div className="absolute -bottom-4 -right-4 w-3 h-3 bg-blue-200 rounded-full opacity-60 animate-float" style={{ animationDelay: '1.5s' }}></div>
                      </div>
                      <div className="text-center space-y-2">
                        <p className="text-base font-medium text-slate-700 animate-slide-up">No messages yet</p>
                        <p className="text-sm text-slate-500 animate-slide-up" style={{ animationDelay: '0.2s' }}>Start the conversation by sending a message</p>
                      </div>
                      {/* Animated wave effect */}
                      <div className="mt-6 flex items-center gap-1">
                        <div className="h-1 w-1 bg-sky-400 rounded-full animate-wave" style={{ animationDelay: '0s' }}></div>
                        <div className="h-1.5 w-1.5 bg-sky-400 rounded-full animate-wave" style={{ animationDelay: '0.1s' }}></div>
                        <div className="h-2 w-2 bg-sky-400 rounded-full animate-wave" style={{ animationDelay: '0.2s' }}></div>
                        <div className="h-1.5 w-1.5 bg-sky-400 rounded-full animate-wave" style={{ animationDelay: '0.3s' }}></div>
                        <div className="h-1 w-1 bg-sky-400 rounded-full animate-wave" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  ) : (
                    groupedMessages.map((group) => (
                      <div key={group.date} className="space-y-3">
                        {/* Date Header */}
                        <div className="flex items-center justify-center my-5">
                          <div className="px-4 py-1.5 bg-white/60 backdrop-blur-md rounded-full border border-sky-200/50 shadow-sm">
                            <span className="text-xs font-light text-sky-600 tracking-wide">
                              {group.date}
                            </span>
                          </div>
                        </div>

                        {/* Messages for this date */}
                        {group.messages.map((msg) => {
                          const isOwn = msg.senderId === session?.user?.id;
                          const isSystem =
                            msg.messageType === 'system' ||
                            msg.messageType === 'bot' ||
                            msg.messageType === 'task_notification';

                          // Check if this is a task notification
                          // Task notifications can be from bot (task_notification type) or direct messages with task metadata
                          const isTaskNotification = msg.messageType === 'task_notification' ||
                            (msg.metadata?.taskTitle || msg.metadata?.taskStatus || msg.metadata?.type || msg.relatedTaskId);
                          const taskInfo = isTaskNotification ? parseTaskNotification(msg.content, msg.metadata) : null;

                          const isSelected = selectedMessageIds.has(msg.id);
                          const canSelect = !isSystem; // Don't allow selection of system messages

                          return (
                            <div
                              key={msg.id}
                              className={`flex items-start gap-2 ${isOwn && !isTaskNotification ? 'justify-end' : 'justify-start'} group ${canSelect ? 'cursor-pointer' : ''}`}
                              onDoubleClick={() => {
                                if (canSelect) {
                                  toggleMessageSelection(msg.id);
                                }
                              }}
                            >
                              {/* Checkbox for message selection */}
                              {canSelect && isSelected && (
                                <button
                                  type="button"
                                  onClick={e => {
                                    e.stopPropagation();
                                    toggleMessageSelection(msg.id);
                                  }}
                                  className="mt-1 flex-shrink-0"
                                  title="Select message"
                                >
                                  <CheckSquare className="h-4 w-4 text-blue-600" />
                                </button>
                              )}
                              {isTaskNotification ? (() => {
                                const featuredImage = getMetadataString(msg.metadata, 'featuredImage');
                                const taskTitle = getMetadataString(msg.metadata, 'taskTitle') || getMetadataString(msg.metadata, 'title');
                                const requesterName = getMetadataString(msg.metadata, 'requesterName');
                                const requesterRole = getMetadataString(msg.metadata, 'requesterRole');
                                const approverName = getMetadataString(msg.metadata, 'approverName');
                                const approverRole = getMetadataString(msg.metadata, 'approverRole');
                                const requestType = getMetadataString(msg.metadata, 'requestType');
                                const postType = getMetadataString(msg.metadata, 'postType') || getMetadataString(msg.metadata, 'taskType');
                                const actionType = getMetadataString(msg.metadata, 'actionType');
                                const taskStatus = getMetadataString(msg.metadata, 'taskStatus');
                                const comment = getMetadataString(msg.metadata, 'comment');
                                const reason = getMetadataString(msg.metadata, 'reason');
                                const postId = getMetadataString(msg.metadata, 'postId');
                                const hasRequestInfo: boolean = Boolean(requesterName) || Boolean(approverName) || Boolean(requestType);
                                
                                const requestInfoSection: React.ReactNode = hasRequestInfo ? (
                                  <div className="space-y-2 bg-slate-50/60 rounded-md px-3 py-2.5 border border-slate-100">
                                    <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-2">Request Details</div>
                                    {requesterName ? (
                                      <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500 font-normal">Requested by:</span>
                                        <span className="text-slate-700 font-normal">
                                          {String(requesterName)}
                                          {requesterRole ? ` (${String(requesterRole)})` : ''}
                                        </span>
                                      </div>
                                    ) : null}
                                    {requestType ? (
                                      <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500 font-normal">Request applied:</span>
                                        <span className="text-slate-700 font-normal">{String(requestType)}</span>
                                      </div>
                                    ) : null}
                                    {approverName ? (
                                      <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/60">
                                        <span className="text-slate-500 font-normal">
                                          {actionType?.includes('assigned') ? 'Assigned by:' : actionType?.includes('approved') ? 'Approved by:' : 'Action by:'}
                                        </span>
                                        <span className="text-slate-700 font-normal">
                                          {String(approverName)}
                                          {approverRole ? ` (${String(approverRole)})` : ''}
                                        </span>
                                      </div>
                                    ) : null}
                                  </div>
                                ) : null;

                                return (
                                  // Task Notification Card - Clean, organized design with all information
                                  <div className={`w-[80%] rounded-md bg-white/98 backdrop-blur-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border overflow-hidden hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-200 ${isSelected
                                    ? 'border-blue-500 ring-2 ring-blue-200'
                                    : 'border-gray-200/60'
                                    }`}>
                                    {/* Header */}
                                    <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-slate-50/80 via-blue-50/40 to-slate-50/80 border-b border-gray-100/40">
                                      <div className="flex items-center gap-2">
                                        <div className="p-1 rounded-md bg-blue-100/50">
                                          <Bell className="h-3 w-3 text-blue-500 flex-shrink-0" />
                                        </div>
                                        <span className="text-xs font-normal text-slate-600 tracking-wide">
                                          {msg.senderName || 'Task Notification Bot'}
                                        </span>
                                      </div>
                                      <span className="!text-xs text-slate-400 font-light">
                                        {formatTime(msg.createdAt)}
                                      </span>
                                    </div>

                                    {/* Main Content */}
                                    <div className="space-y-3">
                                      {/* Featured Image */}
                                      {featuredImage && (() => {
                                        // For local uploads we keep the relative `/uploads/...` path so that
                                        // next/image treats it as a same-origin image without needing remote config.
                                        // For any non-relative paths, fall back to getPublicImageUrl.
                                        const isRelative = featuredImage.startsWith('/');
                                        const imageSrc = isRelative ? featuredImage : getPublicImageUrl(featuredImage);

                                        return (
                                          <div className="w-full h-48 relative overflow-hidden bg-gray-100">
                                            <Image
                                              src={imageSrc}
                                              alt={taskTitle || 'Post featured image'}
                                              fill
                                              className="object-cover"
                                              sizes="(max-width: 768px) 100vw, 400px"
                                              onError={(event) => {
                                                // Gracefully fall back to a neutral placeholder image
                                                try {
                                                  event.currentTarget.src = '/test-images/default-avtar.png';
                                                } catch {
                                                  // noop – if this fails, we simply leave the broken image
                                                }
                                              }}
                                            />
                                          </div>
                                        );
                                      })()}

                                      <div className="px-4 py-3 space-y-3">
                                        {/* Action Type Header */}
                                        {(actionType || taskInfo?.actionType) && (
                                          <div className="pb-2 border-b border-gray-200/60">
                                            <h4 className="text-xs font-medium text-slate-900 uppercase tracking-wide">
                                              {actionType || (taskInfo?.actionType as string | undefined) || ''}
                                            </h4>
                                          </div>
                                        )}

                                        {/* Task Info Section */}
                                        {(taskTitle || taskInfo?.taskName || postType) && (
                                          <div className="space-y-2 bg-slate-50/60 rounded-md px-3 py-2.5 border border-slate-100">
                                            <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-2">Task Info</div>
                                            {taskTitle && (
                                              <div className="text-sm font-normal text-slate-700 leading-tight">
                                                {taskTitle}
                                              </div>
                                            )}
                                            {postType && (
                                              <div className="flex items-center justify-between text-xs pt-1">
                                                <span className="text-slate-500 font-normal">Post type:</span>
                                                <span className="text-slate-700 font-normal capitalize bg-white px-2 py-1 rounded border border-slate-200">
                                                  {postType === 'blog' ? 'Blog' : postType === 'news-pr' ? 'News & PR' : postType === 'thought' ? 'Thought Leadership' : postType}
                                                </span>
                                              </div>
                                            )}
                                          </div>
                                        )}

                                        {/* Requester & Approver Info Section */}
                                        {requestInfoSection}

                                        {/* Status Section */}
                                        {taskStatus && (
                                          <div className="space-y-2 bg-slate-50/60 rounded-md px-3 py-2.5 border border-slate-100">
                                            <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wide mb-1">Status</div>
                                            <div>
                                              <span className={`text-sm px-3 py-1.5 rounded border inline-block font-normal ${getTaskStatusColor(taskStatus)}`}>
                                                {formatTaskStatus(taskStatus)}
                                              </span>
                                            </div>
                                          </div>
                                        )}

                                        {/* Professional Message Section */}
                                        {msg.content && typeof msg.content === 'string' && (
                                          <div className="bg-blue-50/40 rounded-md px-3 py-2.5 border border-blue-100/50">
                                            <p className="text-xs text-slate-700 font-light leading-snug">
                                              {msg.content}
                                            </p>
                                          </div>
                                        )}

                                        {/* Reason/Comment Section - Always show if available */}
                                        {(taskInfo?.reason || comment || reason) && (
                                          <div className="bg-amber-50/40 rounded-md px-3 py-2.5 border border-amber-100/50">
                                            <div className="text-[10px] font-medium text-amber-700 uppercase tracking-wide mb-1.5">
                                              {taskInfo?.reason || reason ? 'Reason' : 'Comment'}
                                            </div>
                                            <p className="text-sm text-slate-700 font-light leading-snug">
                                              {taskInfo?.reason || reason || comment || ''}
                                            </p>
                                          </div>
                                        )}

                                        {/* View Details Button */}
                                        {(postId || msg.relatedTaskId) && (
                                          <div className="pt-2 border-t border-gray-100/50">
                                            <button
                                              onClick={(e) => {
                                                e.preventDefault();
                                                const taskId = msg.relatedTaskId || postId;
                                                if (taskId) {
                                                  window.location.href = `/admin/account/tasks?taskId=${taskId}`;
                                                } else {
                                                  window.location.href = '/admin/account/tasks';
                                                }
                                              }}
                                              className="w-full inline-flex items-center justify-center gap-2 rounded-sm border border-blue-200 bg-white px-3 py-1 text-xs text-blue-700 shadow-sm transition-all duration-200 hover:bg-blue-50 hover:shadow"
                                            >

                                              <span>View Details</span>

                                            </button>
                                            <span className="text-[10px] text-slate-400 font-normal mt-2 block text-center">
                                              Task ID: {msg.relatedTaskId || postId || 'N/A'}
                                            </span>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })() : (
                                // Regular Message
                                <div
                                  className={`max-w-[75%] rounded-md px-3 py-2 shadow-sm border backdrop-blur-md transition-all ${isSelected
                                    ? 'ring-2 ring-blue-200 border-blue-500'
                                    : ''
                                    } ${isSystem
                                      ? 'bg-sky-50/10 border-sky-100'
                                      : isOwn
                                        ? 'bg-sky-500/48 border-sky-100 text-white'
                                        : 'bg-white/60 border-white/70 text-slate-900'
                                    }`}
                                >
                                  {!isOwn && !isSystem && (
                                    <p className="text-xs font-medium mb-1 text-gray-600">
                                      {msg.senderName}
                                    </p>
                                  )}
                                  {isSystem && (
                                    <div className="flex items-center gap-2 mb-1">
                                      {getMessageIcon(msg.messageType)}
                                      <span className="text-xs font-medium text-emerald-700">
                                        {msg.senderName}
                                      </span>
                                    </div>
                                  )}
                                  {renderMessageContent(msg.content)}
                                  <div className="flex items-end gap-1 mt-1">
                                    <span className={`text-xs ${isOwn ? 'text-sky-100' : 'text-gray-500'}`}>
                                      {formatTime(msg.createdAt)}
                                    </span>
                                    {/* Read receipts for own messages */}
                                    {isOwn && !isSystem && (
                                      <div className="flex items-center">
                                        {msg.isRead ? (
                                          <CheckCircle2 className="h-3.5 w-3.5 text-green-600 dark:text-green-500" />
                                        ) : (
                                          <CheckCircle className="h-3.5 w-3.5 text-sky-200/70" />
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-3 border-t border-white/40 bg-white/80 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    {/* Emoji button (UI only for now) */}
                    <button
                      type="button"
                      className="p-2 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                      <Smile className="h-5 w-5" />
                    </button>

                    {/* Input + attachment inside pill */}
                    <div className="flex-1 flex items-center bg-white/90 border border-sky-100 rounded-full px-3 py-1 shadow-sm">
                      <textarea
                        ref={inputRef}
                        value={messageInput}
                        onChange={e => setMessageInput(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        placeholder="Type a message"
                        rows={1}
                        className="flex-1 resize-none border-none bg-transparent px-0 py-1 text-sm focus:outline-none"
                      />
                      <button
                        type="button"
                        className="p-1.5 rounded-full text-gray-500 hover:bg-gray-100 transition-colors"
                        title="Attach media"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Paperclip className="h-4 w-4" />
                      </button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                      className="hidden"
                      onChange={handleFileChange}
                    />

                    {/* Send / Mic button */}
                    <button
                      onClick={handleMicClick}
                      disabled={sending || uploading}
                      className={`p-3 rounded-full text-white shadow-md transition-colors ${messageInput.trim()
                        ? 'bg-gradient-to-br from-sky-500 to-blue-600 hover:brightness-110'
                        : isRecording
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-sky-400 hover:bg-sky-500'
                        }`}
                    >
                      {messageInput.trim() ? (
                        <Send className="h-4 w-4" />
                      ) : (
                        <Mic className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

